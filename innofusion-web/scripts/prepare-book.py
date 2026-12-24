"""Offline processing of gemini_generated_video_78da4ce8.mp4, from innofusion-web.
Run with Python, av, opencv-python-headless and numpy. The source and lossless
masters live outside public, in ../asset-work/book/{source.mp4,raw/}.
"""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import json
import av
import cv2 as cv
import numpy as np

cv.setNumThreads(1)
work = Path("../asset-work/book")
out = Path("public/assets/great-hall/book")
raw = work / "raw"


def read(i):
    return cv.imread(str(raw / f"{i:03}.png"))


def disk(n):
    return cv.getStructuringElement(cv.MORPH_ELLIPSE, (n, n))


def silhouette(image, i):
    # Trace the outside only. Dark tooling, binding and page shadows stay solid.
    b, g, r = cv.split(image)
    level = cv.medianBlur(cv.max(r, cv.max(g, b)), 3)
    seed = cv.threshold(level, 6, 255, cv.THRESH_BINARY)[1]
    if 119 <= i <= 230:
        # Separate the neutral, broad turning sheet from the narrow amber
        # spiral above the gutter. Track the stationary edge under the glow
        # from the last clean spread until the left cover starts moving.
        zone = np.s_[:364, 125:1000] if i <= 206 else np.s_[:335, 390:990]
        if i < 170:
            seed[zone] = reference[zone]
        elif i <= 206:
            page = (b[zone] > 31) & (b[zone] * 2.55 > r[zone])
            moving = cv.morphologyEx(page.astype("uint8") * 255, cv.MORPH_OPEN, disk(9))
            if i <= 191:
                # Track the tip where the spiral crosses the moving leaf.
                tips = [(743,195),(739,179),(728,159),(716,142),(700,127),
                        (686,110),(671,96),(653,80),(633,66),(614,54),
                        (593,44),(570,35),(548,27),(525,23),(500,21),
                        (475,22),(449,27),(423,34),(396,44),(367,56),
                        (339,71),(311,90)]
                x, y = tips[i - 170]
                area = np.zeros_like(seed)
                cv.fillConvexPoly(area, np.array([(x,y), (460,322), (681,620),
                                                   (x+390, y+238)]), 255)
                moving = cv.bitwise_and(moving, area[zone])
            seed[zone] = cv.max(reference[zone], moving)
        else:
            # Once the light shaft has faded, reject disconnected sparkles.
            strong = cv.threshold(level[zone], 17, 255, cv.THRESH_BINARY)[1]
            seed[zone] = cv.morphologyEx(strong, cv.MORPH_OPEN, disk(11))
            if i < 217:
                seed[:300, 480:980] = reference[:300, 480:980]
    joined = cv.morphologyEx(seed, cv.MORPH_CLOSE, disk(9))
    contours = cv.findContours(joined, cv.RETR_EXTERNAL, cv.CHAIN_APPROX_SIMPLE)[0]
    return cv.drawContours(np.zeros_like(seed), [max(contours, key=cv.contourArea)], -1, 255, -1)


def matte(i):
    image = read(i)
    mask = silhouette(image, i)
    alpha = cv.GaussianBlur(cv.erode(mask, disk(5)), (7, 7), 1.15)
    # Recover straight colour from the premultiplied light on black. Retain
    # soft edges, gold dust and the separate source mark at its native position.
    light = np.zeros_like(alpha)
    light[555:645, 1115:1205] = 255
    if 119 <= i <= 230:
        light[:380, 215:1000] = 255
    region = cv.bitwise_or(light, cv.dilate(mask, disk(9)))
    b, g, r = cv.split(image)
    emission = cv.subtract(cv.max(r, cv.max(g, b)), 3)
    if 119 <= i < 217:
        # Feather through local subpixel changes at the upper page boundary.
        edge = np.s_[:364, 205:990] if i <= 206 else np.s_[:292, 480:980]
        alpha[edge] = cv.max(cv.erode(alpha[edge], disk(23)), cv.min(alpha[edge], cv.multiply(cv.GaussianBlur(r[edge], (3, 3), 0), 3)))
    alpha = cv.max(alpha, cv.bitwise_and(region, emission))
    straight = [cv.divide(ch, alpha, scale=255) for ch in (b, g, r)]
    # The source spiral runs beyond the top of the shot. Soften only its
    # clipped boundary, after unmultiplying so the light also fades out.
    if 120 <= i <= 210:
        alpha[:58] = np.rint(alpha[:58] * np.linspace(0, 1, 58)[:, None])
    return cv.merge([*straight, alpha])


def encode(i):
    file = {0: "closed-book.webp", 116: "open-book.webp"}.get(i, f"frames/{i:03}.webp")
    if not cv.imwrite(str(out / file), matte(i), [cv.IMWRITE_WEBP_QUALITY, 86]):
        raise IOError(file)
    return {"index": i, "file": file, "seconds": round(times[i], 6)}


if __name__ == "__main__":
    raw.mkdir(parents=True, exist_ok=True)
    (out / "frames").mkdir(parents=True, exist_ok=True)
    times = []
    with av.open(str(work / "source.mp4")) as source:
        for i, frame in enumerate(source.decode(video=0)):
            assert (frame.width, frame.height) == (1280, 720)
            assert abs(frame.time - i / 24) < 1e-6
            times.append(frame.time)
            if not cv.imwrite(str(raw / f"{i:03}.png"), frame.to_ndarray(format="bgr24")):
                raise IOError(i)
    assert len(times) == 240
    reference = silhouette(read(118), 118)
    with ThreadPoolExecutor(max_workers=3) as pool:
        manifest = {
            "source": "gemini_generated_video_78da4ce8.mp4",
            "width": 1280, "height": 720, "fps": 24,
            "inclusiveFrameRanges": {
                "closed": [0, 16], "opening": [17, 63], "open": [64, 69],
                "firstPages": [70, 103], "openRest": [104, 119],
                "firstLight": [120, 143], "peakSpiral": [144, 169],
                "additionalPages": [170, 206], "dissipation": [198, 230],
                "closing": [207, 229], "closedRest": [230, 239]
            },
            "frames": list(pool.map(encode, range(len(times))))
        }
    (out / "frame-manifest.json").write_text(json.dumps(manifest, indent=2) + "\n")
