"""4x video super-resolution using the Real-ESRGAN anime video v3 checkpoint."""
import argparse
import hashlib
import subprocess
from pathlib import Path

import numpy as np
import torch
from torch import nn


def check(path, digest):
    if hashlib.sha256(path.read_bytes()).hexdigest() != digest:
        raise ValueError(f"Unexpected input: {path}")


def network(weights):
    # SRVGGNetCompact. The published weights contain the learned residual.
    body = []
    for i in range(17):
        body.extend([nn.Conv2d(64 if i else 3, 64, 3, padding=1), nn.PReLU(64)])
    body.extend([nn.Conv2d(64, 48, 3, padding=1), nn.PixelShuffle(4)])
    model = nn.Module()
    model.body = nn.Sequential(*body)
    model.load_state_dict(torch.load(weights, weights_only=True, map_location="cpu")["params"])
    return model.body.eval()


@torch.inference_mode()
def restore(source, weights, sample):
    check(source, "a9f3bd637d9e9f5d5f5a076706b75eddafcf59c5f44b6ff74a94c49365b3b2bc")
    check(weights, "b8a8376811077954d82ca3fcf476f1ac3da3e8a68a4f4d71363008000a18b75d")
    device = "mps" if torch.backends.mps.is_available() else "cpu"
    dtype = torch.float16 if device == "mps" else torch.float32
    model = network(weights).to(device=device, dtype=dtype, memory_format=torch.channels_last)
    frames = 1 if sample else 240
    target = Path("exports") / ("sample.mp4" if sample else "InnoFusion-Landscape-8K-SR.mp4")
    target.parent.mkdir(exist_ok=True)
    ff = ["ffmpeg", "-hide_banner", "-loglevel", "error", "-y"]
    clean = "delogo=x=1696:y=856:w=88:h=88,format=rgb24"
    if sample:
        clean = "trim=start_frame=163:end_frame=164,setpts=PTS-STARTPTS," + clean
    decode = ff + ["-i", str(source), "-an", "-vf", clean, "-fps_mode", "passthrough", "-f", "rawvideo", "-"]
    encode = ff + [
        "-f", "rawvideo", "-pix_fmt", "rgb48le", "-s", "7680x4320", "-r", "24",
        "-i", "-", "-an", "-vf", "scale=out_color_matrix=bt709,format=yuv420p10le",
        "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "iec61966-2-1",
        "-c:v", "libx265", "-preset", "ultrafast", "-crf", "12", "-tag:v", "hvc1",
        "-x265-params", "pools=4:frame-threads=2:log-level=error:keyint=24",
        "-movflags", "+faststart", str(target),
    ]
    print(f"Rendering {frames} frames on {device}", flush=True)
    with subprocess.Popen(decode, stdout=subprocess.PIPE) as reader, \
            subprocess.Popen(encode, stdin=subprocess.PIPE) as writer:
        for index in range(frames):
            data = bytearray(reader.stdout.read(1920 * 1080 * 3))
            frame = torch.frombuffer(data, dtype=torch.uint8).view(1, 1080, 1920, 3)
            frame = frame.permute(0, 3, 1, 2).to(device=device, dtype=dtype) / 255
            # 18 convolution layers. Overlap the strips beyond the entire
            # receptive field to give all pixels the same neighbor context.
            for y in range(0, 1080, 270):
                top = max(y - 20, 0)
                tile = frame[:, :, top:y + 290, :].contiguous(memory_format=torch.channels_last)
                residual = model(tile)
                base = nn.functional.interpolate(tile, scale_factor=4, mode="nearest")
                start = (y - top) * 4
                out = (base + residual)[:, :, start:start + 1080, :]
                rgb = out.squeeze(0).permute(1, 2, 0).clamp_(0, 1).contiguous().cpu().numpy()
                writer.stdin.write((rgb.astype(np.float32) * 65535 + 0.5).astype("<u2").tobytes())
            if index % 10 == 9:
                print(index + 1, flush=True)
    if reader.returncode or writer.returncode:
        raise RuntimeError("FFmpeg failed")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path)
    parser.add_argument("weights", type=Path)
    parser.add_argument("--sample", action="store_true")
    args = parser.parse_args()
    restore(args.source, args.weights, args.sample)
