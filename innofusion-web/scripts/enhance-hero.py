"""Offline processing. Run from innofusion-web with PyAV, NumPy and Pillow."""

import argparse
import csv
import hashlib
import itertools
import json
import math
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import av
import numpy as np
from PIL import Image, ImageFilter

work = Path("../asset-work")
masters = work / "hero-masters"
trials = work / "hero-trials"
hero = Path("public/assets/hero")
output = hero / "frames-v2"
slots = json.loads(Path("src/rendering/frames.json").read_text())
ids = list(dict.fromkeys(slots))
assert len(slots) == 183 and len(ids) == 149
samples = ["001", "039", "064", "098", "132", "183"]


def save_table(file, cols, rows):
    with file.open("w", newline="") as handle:
        writer = csv.writer(handle, lineterminator="\n")
        writer.writerow(cols)
        writer.writerows(rows)


def master(n):
    return masters / f"frame-{n:03d}.png"


def extract(path):
    masters.mkdir(parents=True, exist_ok=True)
    if not (work / ".gitignore").exists():
        (work / ".gitignore").write_text("*\n")
    with av.open(path) as container:
        stream = container.streams.video[0]
        c = stream.codec_context
        print(
            stream,
            stream.time_base,
            c.bit_rate,
            c.colorspace,
            c.color_range,
            c.color_primaries,
            c.color_trc,
        )
        assert (c.width, c.height, c.name, c.colorspace, c.color_range) == (
            1920,
            1080,
            "h264",
            6,
            1,
        )
        assert stream.average_rate == 24 and stream.frames == 240
        rows = []
        prev = None
        for n, frame in enumerate(container.decode(stream), 1):
            assert frame.pts == (n - 1) * 512 and frame.time_base == stream.time_base
            # SMPTE 170M matrix, limited-range YUV to full RGB, retain sRGB transfer.
            image = frame.to_image()
            image.save(master(n), compress_level=1)
            arr = np.asarray(image)
            small = np.asarray(image.convert("L").resize((320, 180)), dtype=np.int16)
            rows.append(
                [
                    n,
                    frame.pts,
                    str(frame.time_base),
                    frame.time,
                    frame.pict_type,
                    hashlib.sha256(arr).hexdigest(),
                    round(float(np.abs(small - prev).mean()), 5) if n > 1 else 0,
                ]
            )
            prev = small
    assert len(rows) == 240
    save_table(
        work / "timestamps.csv",
        [
            "source",
            "pts",
            "base",
            "seconds",
            "picture_type",
            "sha256_rgb",
            "previous_luma_mae_320",
        ],
        rows,
    )
    print("decoded", len(rows), "unique RGB", len({r[5] for r in rows}))
    match(rows)


def signature(im):
    # Center luminance to reduce sensitivity to global offsets from prior transcodes.
    a = np.asarray(
        im.convert("L").resize((240, 135), Image.Resampling.BOX), dtype=np.float32
    ).ravel()
    return a - a.mean()


def match(rows):
    src = []
    for row in rows:
        im = Image.open(master(row[0]))
        assert (
            im.size == (1920, 1080)
            and hashlib.sha256(np.asarray(im)).hexdigest() == row[5]
        )
        src.append(signature(im))
    old = [signature(Image.open(hero / (i + ".jpg"))) for i in ids]
    src = np.stack(src)
    distances = np.stack([np.mean(np.abs(src - frame), axis=1) for frame in old])
    # Dynamic programming, strictly increasing source indices for distinct pictures.
    score = distances.astype("float64")
    for i in range(1, len(ids)):
        score[i, 1:] += np.minimum.accumulate(score[i - 1, :-1])
        score[i, 0] = np.inf
    end = score.shape[1]
    mapping = {}
    for i in reversed(range(len(ids))):
        end = int(score[i, :end].argmin())
        mapping[ids[i]] = end + 1
    table = []
    for pos, id in enumerate(slots, 1):
        n = mapping[id]
        table.append(
            [pos, id, n, rows[n - 1][3], float(distances[ids.index(id), n - 1])]
        )
    assert all(a[2] <= b[2] for a, b in itertools.pairwise(table))
    save_table(
        work / "matches.csv", ["slot", "id", "source", "seconds", "centered_mae"], table
    )
    print("matches", table[::15], table[-1], "worst", max(table, key=lambda r: r[-1]))


def mapping():
    with (work / "matches.csv").open() as f:
        return {r["id"]: int(r["source"]) for r in csv.DictReader(f)}


def enhance(im, mode):
    if mode == "A":
        return im
    gray = im.convert("L")
    y = np.asarray(gray, dtype="f")

    def low(radius):
        return np.asarray(gray.filter(ImageFilter.GaussianBlur(radius)), dtype="f")

    fine = y - low(1.15)
    # Reject shallow gradient noise. Limit luma change around high contrast edges.
    gate = np.clip((np.abs(fine) - 1) / 4, 0, 1)
    detail = fine * gate
    if mode == "B":
        delta = 0.36 * detail
    elif mode == "C":
        delta = 0.32 * detail + 0.48 * (low(0.8) - y) * (1 - gate)
    elif mode == "D":
        delta = 0.28 * detail + 0.075 * (y - low(6)) * gate
    else:
        raise ValueError(mode)
    delta = np.clip(delta, -5, 5) * np.clip(y / 16, 0, 1)
    delta[830:990, 1660:1820] = 0  # preserve four-point source mark
    arr = np.asarray(im, dtype=np.int16) + np.rint(delta).astype(np.int16)[:, :, None]
    return Image.fromarray(np.clip(arr, 0, 255).astype("uint8"))


def metrics(ref, im):
    a = np.asarray(ref.convert("L"), dtype="f")
    b = np.asarray(im.convert("L"), dtype="f")
    mse = ((a - b) ** 2).mean()
    psnr = round(10 * math.log10(255**2 / mse), 3) if mse else "inf"
    region = b[100:520, 730:1320]
    return [
        psnr,
        round(float(abs(a - b).mean()), 4),
        round(float(abs(np.diff(region, axis=1)).mean()), 4),
    ]


def trial(id):
    d = trials / id
    d.mkdir(exist_ok=True, parents=True)
    im = Image.open(master(mapping()[id])).convert("RGB")
    rows = []
    import shutil

    shutil.copyfile(hero / (id + ".jpg"), d / "old.jpg")
    for mode in ["A", "B", "C", "D"]:
        pic = enhance(im, mode)
        pic.save(d / (mode + ".png"), compress_level=2)
    ref = Image.open(d / "B.png")
    for quality in [92, 95, 100]:
        ref.save(d / f"q{quality}.webp", quality=quality, method=4)
    ref.save(d / "lossless.webp", lossless=True, method=4)
    for quality in [85, 88, 90, 95]:
        ref.save(d / f"q{quality}.jpg", quality=quality, optimize=True)
    for path in sorted(d.iterdir()):
        pic = Image.open(path)
        rows.append(
            [
                id,
                path.name,
                path.stat().st_size,
                *metrics(im, pic),
                metrics(ref, pic)[0],
            ]
        )
    return rows


def trials_run():
    with ThreadPoolExecutor(3) as pool:
        rows = [row for group in pool.map(trial, samples) for row in group]
    save_table(
        work / "trials.csv",
        [
            "id",
            "trial",
            "bytes",
            "psnr_y_A",
            "mae_y_A",
            "horizontal_detail",
            "psnr_y_B",
        ],
        rows,
    )


def portrait(im):
    return im.crop((408, 0, 1624, 1080)).resize((912, 810), Image.Resampling.LANCZOS)


def produce(item):
    name, n = item
    full = enhance(Image.open(master(n)).convert("RGB"), "B")
    for folder, pic in [(output, full), (output / "small", portrait(full))]:
        if folder == output:
            pic.save(folder / (name + ".jpg"), quality=88, optimize=True)
        else:
            pic.save(folder / (name + ".webp"), quality=92, method=4)
        if name == "183":
            # Keep the handoff silhouette, including the existing resampled mobile matte.
            alpha = Image.open(
                hero / folder.relative_to(output) / "castle.webp"
            ).getchannel("A")
            pic.putalpha(alpha)
            pic.save(folder / "castle.webp", quality=92, method=4)


def verify():
    with (work / "matches.csv").open() as f:
        match_rows = list(csv.DictReader(f))
    assert [r["id"] for r in match_rows] == slots
    assert list(mapping().values()) == list(range(16, 165))
    with (work / "timestamps.csv").open() as f:
        hashes = {int(r["source"]): r["sha256_rgb"] for r in csv.DictReader(f)}
    rows = []
    for sub in ("", "small"):
        folder = output / sub
        suffix = ".webp" if sub else ".jpg"
        assert {p.stem for p in folder.glob("[0-9]*" + suffix)} == set(ids)
        castle = Image.open(folder / "castle.webp")
        assert (
            castle.getchannel("A").tobytes()
            == Image.open(hero / sub / "castle.webp").getchannel("A").tobytes()
        )
        previous = None
        for name, n in mapping().items():
            src = Image.open(master(n))
            assert hashlib.sha256(np.asarray(src)).hexdigest() == hashes[n]
            if sub:
                src = portrait(src)
            path = folder / (name + suffix)
            pic = Image.open(path)
            assert pic.format == ("WEBP" if sub else "JPEG") and pic.size == src.size
            stats = metrics(src, pic)
            assert stats[0] > 42, (name, stats)
            # How much additional frame-to-frame change did the pipeline introduce?
            a, b = [
                np.asarray(im.convert("L").resize((480, 270)), dtype="f")
                for im in (src, pic)
            ]
            delta = 0
            if previous is not None:
                sa, sb = previous
                delta = float(abs(b - sb).mean() - abs(a - sa).mean())
            previous = a, b
            old = hero / sub / (name + suffix)
            rows.append(
                [
                    sub or "desktop",
                    name,
                    n,
                    path.stat().st_size,
                    *stats[:2],
                    round(delta, 5),
                    metrics(src, Image.open(old))[0],
                ]
            )
        print(folder, "verified", len(ids), "frames and unchanged castle alpha")
    save_table(
        work / "verified.csv",
        [
            "view",
            "id",
            "source",
            "bytes",
            "psnr_y",
            "mae_y",
            "motion_delta",
            "old_psnr_y",
        ],
        rows,
    )


if __name__ == "__main__":
    if not __debug__:
        raise RuntimeError("Validation requires Python assertions")
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("stage", choices=["extract", "trials", "produce", "verify"])
    parser.add_argument("video", type=Path, nargs="?")
    args = parser.parse_args()
    if args.stage == "extract":
        if not args.video:
            parser.error("extract needs an input MP4")
        extract(str(args.video))
    elif args.stage == "trials":
        trials_run()
    elif args.stage == "produce":
        (output / "small").mkdir(exist_ok=True, parents=True)
        with ThreadPoolExecutor(3) as pool:
            list(pool.map(produce, mapping().items()))
        verify()
    else:
        verify()
