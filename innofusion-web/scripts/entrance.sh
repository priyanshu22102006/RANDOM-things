#!/bin/bash
# Render the opening from the restored film and dissolve into the artist's
# still once the moon reaches the top. Keep the original 24 fps cadence.
set -euo pipefail
art=${1:?Pass the original Gradient_background_01d6fb76_2K.jpg}
out=public/assets/hero/arrival
mkdir -p "$out"/{portrait,hd,uhd,8k}
# Opening frame 26 (1.083 s), final motion frame 163 (6.79 s).
# The last half-second brings back the fine window and forest detail.
ffmpeg -v error -y -threads 4 -i exports/InnoFusion-Landscape-8K-SR.mp4 -i "$art" \
  -filter_complex_threads 4 -filter_complex "
  [0:v]trim=start_frame=26:end_frame=177,setpts=PTS-STARTPTS,format=yuv420p10le[shot];
  [1:v]scale=7680:4320:flags=lanczos+accurate_rnd:in_color_matrix=bt601:out_color_matrix=bt709:out_range=tv,format=yuv420p10le,unsharp=5:5:0.38,loop=loop=12:size=1:start=0,setpts=N/(24*TB),fps=24,tpad=stop_mode=clone:stop_duration=1,format=yuva420p10le,fade=t=in:start_frame=0:nb_frames=11:alpha=1,setpts=PTS+138/24/TB[end];
  [shot][end]overlay=format=yuv420p10:shortest=1,format=yuv420p10le,delogo=x=6950:y=3600:w=550:h=520:enable='gte(n,138)'[v]" \
  -map '[v]' -an -color_primaries bt709 -colorspace bt709 -color_trc iec61966-2-1 \
  -c:v libx265 -crf 13 -preset ultrafast -tag:v hvc1 -movflags +faststart \
  -x265-params 'pools=4:frame-threads=2:log-level=error:keyint=24' "$out/8k/rise.mp4"
ffmpeg -v error -y -threads 4 -i "$out/8k/rise.mp4" -filter_threads 3 \
  -vf 'scale=3840:2160:flags=lanczos,format=yuv420p' -c:v libx264 -crf 14 -preset fast -threads 4 -movflags +faststart "$out/uhd/rise.mp4" \
  -vf 'scale=1920:1080:flags=lanczos,format=yuv420p' -c:v libx264 -crf 14 -preset fast -threads 3 -movflags +faststart "$out/hd/rise.mp4" \
  -vf 'crop=4864:4320:1632:0,scale=1216:1080:flags=lanczos,format=yuv420p' -c:v libx264 -crf 14 -preset fast -threads 2 -movflags +faststart "$out/portrait/rise.mp4"
# Derive all the CSS planes from the exact last frame for a seamless handoff.
ffmpeg -v error -y -threads 4 -sseof -0.5 -i "$out/8k/rise.mp4" -vf 'reverse,scale=iw:ih:in_color_matrix=bt709:out_color_matrix=bt601,format=yuvj444p' -frames:v 1 -q:v 1 "$out/8k/183.jpg"
node scripts/layers.mjs "$out/"
