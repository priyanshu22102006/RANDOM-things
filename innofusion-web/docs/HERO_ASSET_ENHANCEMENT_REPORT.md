# Hero asset enhancement

This report records the original 1080p workflow and frame mapping. Use the [current 8K rebuild instructions](../README.md#rebuild-the-landscape) for playback assets. Restoring the older frames would bring back the corner mark.

## Source and timing

I used the supplied `Animating_magical_landscape_tran…_5f0ee720_1080p.mp4`. I found no separate file named `16540.mp4`. The supplied file matches the requested metadata and scene. Its SHA-256 is `a9f3bd637d9e9f5d5f5a076706b75eddafcf59c5f44b6ff74a94c49365b3b2bc`.

PyAV decoded video stream 0 with FFmpeg. The stream is H.264, 1920 × 1080 (16∶9), YUV 4∶2∶0, 2,020,313 bits/s, 24 frames/s, 10 seconds. The decoder reports limited range, SMPTE 170M matrix, BT.709 primaries and sRGB transfer. Conversion to full RGB used the decoder's YUV conversion. There was no gamma or levels adjustment. The [timestamps and pixel hashes](hero/timestamps.csv) cover all 240 native frames, PTS 0 through 122368 at 512 ticks per frame on a 1/12288 time base. Each 8-bit RGB PNG was reopened and compared against the decoded pixel hash. No interpolation or frame rate conversion was used.

All 240 decoded frames had different pixel hashes. Of 239 adjacent pairs, 26 changed by under 0.1 luma levels on average at 320 × 180. The hills, castle, rising moon, glowing windows and water gradually settle. The compressed video already softens fine details during movement, with soft distant ridges, glow and fog also present in the stable scene. Lost source detail cannot be recovered by sharpening.

The site at baseline `9f18260` had a clean working tree. Its 183 original numbered JPEGs in `../Assets` resolve to **149 unique IDs and 34 repeated slots** in [frames.json](../src/rendering/frames.json). The live files use three-digit names from 001 to 183 with intentional gaps. The [complete mapping](hero/matches.csv) minimizes summed mean absolute error between centered 240 × 135 luma signatures, subject to strictly increasing source indices for distinct IDs. Repeated slots reuse their ID's match. The result runs from source **016 to 164** inclusive, 0.625 to 6.7917 seconds. The worst centered error is 0.819 on a 0–255 scale. This is a visual estimate of the old source timing. Several nearly static opening images admit other close matches in isolation. The later stabilized footage was never part of this scroll range.

| Pinned travel | Live ID | Source |
| --- | --- | --- |
| 0% | 001 | 016 |
| 10% | 024 | 037 |
| 25% | 062 | 067 |
| 50% | 122 | 115 |
| 60% | 147 | 135 |
| 67% | 164 | 149 |
| 69% | 168 | 152 |
| 75%, 90%, 100% | 183 | 164 |

The sticky stage and ScrollTrigger in [hero.ts](../src/animation/hero.ts) are unchanged. The first 75% drives the reveal. The frame index is the rounded product of normalized reveal progress and 182. Within that reveal, navigation and title run from 35–75%, details from 75–100%, the composite blends from 90–92% and parallax runs from 92–100%. The final quarter of pinned travel holds the completed view. The composite becomes visible before the canvas reaches 183, as before.

## Quality findings and trials

The deployed JPEGs showed coarse blocks around windows, stepped gradients above the moon and broken spire edges. The portrait files had an additional lossy transcode from those JPEGs. Most of the improvement came from returning to the video. The [native crops](previews/hero-source-comparison.png) show the old frame, direct extraction, mild sharpening and final Q88 JPEG. I also inspected 2× crops, the full browser view and a portrait preview. The [trial measurements](hero/trials.csv) cover IDs 001, 039, 064, 098, 132 and 183.

- A saved the lossless master unchanged.
- **B, selected**, computes luma minus a 1.15 px Gaussian blur, ramps detail weight from zero at 1 level to full at 5, and adds 36% of that weighted difference equally to RGB. The correction is limited to ±5 levels with a linear taper below luma 16. No correction is applied around the four-point mark. The original portrait crop excludes this area. The same parameters apply to every frame.
- C added weak smoothing in flat regions and used 32% detail. It gave little visible benefit over B.
- D used 28% fine detail plus 7.5% contrast at radius 6. It offered little extra definition around windows and risked emphasizing the moon glow. B keeps the smaller spatial footprint.
- No generative reconstruction, upscaling, artificial stars, global contrast or color changes. The native source and capped renderer offered little reason to increase pixel count.

| Six sample files per format | Mean bytes | Mean luma PSNR vs A (dB) | Local Chrome decode (ms) |
| --- | ---: | ---: | ---: |
| Old JPEG | 32,136 | 38.14 | 6.3 |
| A PNG | 809,234 | identical | 16.5 |
| B PNG | 820,853 | 53.95 | 16.8 |
| B lossless WebP | 394,712 | 53.95 | 22.1 |
| B WebP 92 | 79,851 | 48.20 | 13.5 |
| B WebP 95 | 104,023 | 48.76 | 13.6 |
| B WebP 100 | 159,355 | 49.60 | 17.2 |
| B JPEG 95 | 214,208 | 51.03 | 8.2 |

The decode column is the upper median of 18 sequential createImageBitmap calls on in-memory blobs after one warmup pass, with each bitmap closed. It excludes transfer and concurrent rendering. PSNR measures fidelity to the matched source and does not measure perceived sharpness.

## Production choice

The first Q92 WebP desktop run used 12,346,662 bytes but showed 104 distinct frames forward and 101 backward on the tablet, down from 142 and 140. I compared fresh optimized JPEGs at Q85, 88 and 90. Q88 averaged 120,703 bytes and 48.28 dB across the six samples. Q85 showed more visible texture around the lunar edge and Q90 averaged 134,928 bytes for 48.93 dB. In a separate playback comparison with the same corrected canvas, median tablet bitmap time was 16.5 ms for Q88 JPEG, 31.6 ms for Q92 WebP and 13.1 ms for the old JPEG. Q88 showed 141/137 distinct frames versus WebP's 105/117. I chose **optimized JPEG Q88 for desktop and tablet** to keep up with rapid input. These JPEGs are encoded once from B.

**Portrait uses WebP Q92** with the original x=408, y=0, 1216 × 1080 crop and a single Lanczos resize to 912 × 810 from B. Phones retain the smaller image dimensions and WebP path. The desktop 001 file is also the existing preload and fallback poster on all screens.

The separate castle image made from the original frame 183 JPEG caused a visible drop in definition at the blend. In the fully opaque desktop foreground, old luma differed from B by 2.60 levels on average versus 0.69 for a new Q92 WebP sample. I changed only the RGB input for the two castle images, using B from the matched final frame. Both decoded alpha channels match the original masks byte for byte. The plate, moon, sky, title and movement remain unchanged. Some pre-existing jagged matte edges and softness in the held moon remain.

| Numbered assets, bytes | Count | Total | Mean | Maximum |
| --- | ---: | ---: | ---: | ---: |
| Desktop original | 149 | 4,599,351 | 30,868 | 60,001 |
| Desktop new | 149 | 18,480,763 | 124,032 | 169,395 |
| Portrait original | 149 | 3,310,418 | 22,218 | 32,960 |
| Portrait new | 149 | 6,782,150 | 45,518 | 70,202 |

Together the numbered sets total 25,262,913 bytes on disk versus 7,909,769. The additional castle images are 109,466 and 76,236 bytes, previously 70,462 and 75,544. A visitor fetches a moving window of one variant. Full unique-file totals exclude duplicate requests, retries and overhead. More data is required on slow connections. The desktop opening eight files total 620,331 bytes versus 338,874. The portrait opening seven total 140,624 versus 67,360.

[All 298 output measurements](hero/verified.csv) include every ID once per variant. Mean per-frame luma PSNR rose from 37.61 to 48.08 dB on desktop and 37.83 to 47.03 dB on portrait versus the corresponding source or source crop. The largest increase in mean adjacent frame difference at 480 × 270 was 0.044 luma levels for desktop and 0.303 for portrait. This check helps flag instability but cannot rule out every local artifact. The [browser comparison](previews/hero-browser-comparison.png) shows 100% crops at 25%, 50% and 75% of pinned travel. The improvements are most apparent at the star edges, spires, moon boundary and rows of lit windows.

## Renderer and performance

The old width-only backing scale could make CSS enlarge the canvas to meet `object-fit: cover`. The new calculation uses the larger of the width and height ratios before applying the same DPR limits of 2 desktop and 1.5 portrait, capped at native resolution. CSS position, masks and crop are unchanged. The canvas uses standard browser interpolation, with no image blur, backdrop filter or Next image transformation on the sequence. The intentional title blur and final 1.02× foreground scale remain.

| Local Chrome viewport | CSS canvas | Backing before | Backing after |
| --- | --- | --- | --- |
| 1920 × 1080, DPR 1 | 1920 × 864 | 1920 × 1080 | 1920 × 1080 |
| 768 × 1024, DPR 1 | 768 × 532 | 768 × 432 | 946 × 532 |
| 390 × 844, DPR 2 | 390 × 439 | 585 × 520 | 741 × 658 |

The [tablet and phone comparison](previews/hero-portrait-comparison.png) shows tablet 50%, phone 50% and phone 75% in device pixels. The phone retains its 1.5× DPR ceiling. A screen larger than the source can still magnify the image.

| View | Ready ms | Median bitmap ms | Draw p95 ms | Forward rAF/s and IDs | Reverse rAF/s and IDs |
| --- | ---: | ---: | ---: | ---: | ---: |
| Desktop before | 2,228 | 19.45 | 0.1 | 33 / 65 | 40 / 97 |
| Desktop after | 1,971 | 22.90 | 0.2 | 41 / 98 | 37 / 100 |
| Tablet before | 1,895 | 11.40 | 0.1 | 59 / 142 | 58 / 140 |
| Tablet after | 1,935 | 13.60 | 0.1 | 58 / 142 | 58 / 143 |
| Phone before | 1,812 | 5.10 | 0.1 | 60 / 145 | 60 / 148 |
| Phone after | 1,821 | 6.70 | 0.1 | 60 / 145 | 60 / 147 |

These are single localhost production runs with headless Chrome and simulated viewports. Ready is navigation through loader completion, including its 1.32 s fade. Bitmap timing includes contention. Draw measures synchronous drawImage submission only. Each three-second rapid sweep covers the reveal and counts animation callbacks and distinct displayed IDs. CPU scheduling varies considerably, especially at 1080p. These measurements do not establish a speedup or predict physical device performance. Rapid input can still skip images.

Observed peak live ImageBitmaps remained 8 on desktop/tablet and 7 on phone, with 3 at the end of each reverse run. Estimated RGBA payload at capacity is 63.3 MiB and 19.7 MiB respectively, excluding the canvas, layers, in-flight decodes and GPU copies. The larger tablet and phone buffers add approximately 0.65 and 0.70 MiB per RGBA surface. The cache, concurrency limits of 3/2, request priority, aborts, nearest-frame behavior, bitmap cleanup, native decoder fallback and loader gating remain as before.

## Regression checks and evidence

- Captured 30 production screenshots before creating replacements and 30 after, at 0, 10, 25, 50, 60, 67, 69, 75, 90 and 100% for each viewport. The scroll offset, ID, CSS dimensions, intro, details, composite opacity and castle offset matched at every position. No page exceptions or HTTP errors were recorded. Full-resolution PNGs and per-viewport JSON are in the local `../asset-work/before` and `../asset-work/after` directories. The three comparison sheets are included in `docs/previews`.
- Started the development server and repeated the 30 captures, forward and reverse sweeps, and checks on all three viewports. All sampled positions matched production. No page or HTTP errors were recorded. Desktop development rendering was slower at 27/28 callbacks per second. These captures are in `../asset-work/dev`.
- Reopened and verified all 298 numbered files, expected IDs, dimensions, endpoint matches, hashes of the source masters, both foreground masks and the 183-entry mapping. The six trial Q88 files match production byte for byte. The 484 entries in the local original-file checksum list still pass. Git shows no changes to the original layers or frames.
- Production build, TypeScript, ESLint, three unit tests, eleven site tests and one performance test passed. The combined process was interrupted during browser tests. The completed rerun used an identical temporary Playwright configuration with port 3247. The separate 1440 × 900 performance test measured 1,486,709 initial transfer bytes, 47 callbacks/s, 77 different IDs, zero CLS and 360 ms LCP on localhost.
- The site tests exercise 320–1920 px widths, loader gating and scroll lock, initial frame, title and navbar, moon stacking, blend, parallax, identical hold screenshots, CTAs, reversing, orientation, reduced motion, blocked sequence, menu, keyboard, touch, Great Hall and downstream interactions. Coverage is local Chrome. No physical phone, throttled mobile network, Safari or Firefox measurements were made.

## Files and reproduction

New assets live in `public/assets/hero/frames-v2/` and its `small/` directory. Each has 149 numbered files and one castle WebP. [heroAssets.ts](../src/rendering/heroAssets.ts) selects the version. The only edits to existing files are the [canvas renderer](../src/rendering/sequence.ts), [hero poster and layer URLs](../src/sections/Hero.tsx), [poster preload](../src/app/layout.tsx) and [browser tests](../tests/site.spec.ts). No CSS, animation, dependency, manifest or unrelated section changed.

New offline tools are [enhance-hero.py](../scripts/enhance-hero.py), [hero-decode.mjs](../scripts/hero-decode.mjs) and [hero-audit.mjs](../scripts/hero-audit.mjs). Processing used an isolated Python 3.14 environment with FFmpeg libraries libavcodec 63.24.100 and libswscale 10.5.100 via PyAV. Run from `innofusion-web` with the original MP4 path in `VIDEO`. The extract stage also recovers the mapping. The produce stage rewrites only the versioned assets and runs verification. The masters and trials remain outside the app and public directory. The four CSVs in `docs/hero` are snapshots of the corresponding work files.

```sh
python3 -m venv ../asset-work/venv
. ../asset-work/venv/bin/activate
python -m pip install av==19.1.0 numpy==2.5.5 Pillow==13.0.0
python scripts/enhance-hero.py extract "$VIDEO"
python scripts/enhance-hero.py trials
node scripts/hero-decode.mjs
python scripts/enhance-hero.py produce
python scripts/enhance-hero.py verify
npm run check
npm run lint
npm test
npm run build
node scripts/hero-audit.mjs audit
npm run e2e -- site.spec.ts
npm run e2e -- performance.spec.ts
node scripts/hero-audit.mjs dev
```

The audit starts and stops its own Next server on 127.0.0.1 port 3263. The app dependencies and Chrome must already be installed. Use different labels to retain multiple production captures. The label `dev` starts Next in development mode.

## Rollback

1. Change `const enhanced = true;` to `const enhanced = false;` in [heroAssets.ts](../src/rendering/heroAssets.ts).
2. Reload the dev site or run `npm run build` and restart the production server. Confirm the poster requests `/assets/hero/001.jpg` and portrait frames request `/assets/hero/small/`. Both castle URLs also revert. No file deletion or regeneration is needed.
3. The asset switch retains the sizing fix. For the exact previous renderer as well, restore only the scale expression in [sequence.ts](../src/rendering/sequence.ts) from commit `9f18260` and remove the new canvas-size assertion in the responsive test. Rebuild. That restores the original tablet upscaling issue.
