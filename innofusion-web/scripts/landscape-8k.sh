#!/bin/bash
# Run from innofusion-web with the original 10 second video as argument 1.
set -euo pipefail
src=${1:?Supply the original 1920x1080 landscape MP4}
[[ $(shasum -a 256 "$src" | cut -d ' ' -f 1) == a9f3bd637d9e9f5d5f5a076706b75eddafcf59c5f44b6ff74a94c49365b3b2bc ]] || { echo 'Source differs from the frame map' >&2; exit 1; }
mkdir -p exports
# Reconstruct the small fixed region from adjacent water/rock pixels before
# scaling. Filter luma gently to avoid halos around the spires and trees.
clean="delogo=x=1696:y=856:w=88:h=88,deblock=filter=weak:block=8:alpha=0.035:beta=0.018:gamma=0.015:delta=0.015,cas=strength=0.38:planes=1"
ffmpeg -hide_banner -loglevel warning -stats -y -i "$src" -an \
  -vf "$clean,scale=7680:4320:flags=spline+accurate_rnd+full_chroma_int,format=yuv420p10le,unsharp=5:5:0.38" \
  -c:v libx265 -preset ultrafast -crf 14 -tag:v hvc1 -movflags +faststart \
  -x265-params 'pools=4:frame-threads=2:log-level=error:keyint=24' \
  exports/InnoFusion-Landscape-8K.mp4
