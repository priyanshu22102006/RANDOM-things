# Motion and loading

## Opening

The initial HTML locks both scroll roots with the loader present. The fixed black layer contains two drifting mist planes and ten SVG bats. Equal progress units represent the bundled manifest, Inter and Cormorant, sky, poster, title, three depth planes and the first Canvas paint or fallback. Failed files settle using available fallback content. There is no minimum wait or simulated progress. At 100% a 1.32-second GSAP timeline moves the planes and flock out to opposite sides and fades the overlay. Its completion hides the loader and releases scrolling. Reduced motion skips the parting animation.

At zero scroll only the scene and bottom-center Scroll to Discover action remain visible. The cue fades over the first 9% of the scroll. Its anchor leads to the completed hero.

## Sequence

A GSAP timeline with scrub enabled measures one sticky hero stage. Travel is the larger of 360svh or 2500px. src/animation/hero.ts maps the entire range onto 183 logical slots with nearest-integer selection. At 35–75% the header descends and the title rises, sharing one linear opacity ramp. At 75–100% the copy, actions and metadata rise and fade in. Reduced motion uses a static composite with a shorter opacity-only reveal. src/rendering/frames.json preserves repeated timing. Full-size JPEGs are identical copies for unique slots. Portrait screens up to 650px wide request 912 × 810 focal crops instead. A media query replaces the player when that distinction changes.

src/rendering/sequence.ts prioritizes target and directional neighbors. Two mobile or three desktop requests run concurrently. The oldest request may finish across a seek to prevent starvation. Superseded requests are aborted. The nearest sufficiently close picture is retained while decoding. A late frame cannot displace a closer displayed picture. A single pending requestAnimationFrame coalesces presentation. Canvas size changes and repaint occur together. DPR is capped at 1.5 or 2 and drawing never exceeds source resolution. ImageBitmap is preferred, with a native image and revocable object URL fallback. Immediate errors get a second attempt. Timed-out or persistently broken files are skipped for this player.

The decoded cache holds up to seven small pictures (about 19.7 MiB RGBA) or eight desktop pictures (63.3 MiB). These are estimates for that cache alone. Browser surfaces, pending decodes, stills, GPU layers and compressed caches consume additional memory. Eviction and unmount close ImageBitmaps, abort requests and cancel scheduled draws.

## Handoff

The title moves independently behind the foreground. The plate, moon and castle use the same frame-183 crop and registered object positioning as Canvas. scripts/layers.mjs traces the mountain ridge and keys dark towers, samples the unobstructed lunar surface and fills concealed areas. The castle alpha doubles as the title occlusion mask. From 92–99% progress the system blends these layers over the running sequence. Relative travel begins at 92%. The subtle difference in speed and scale creates depth. The completed hero remains visible at 100%. Darkness belongs to the following Hall stage, rising over its first 16%, followed by the interior reveal. When a layer fails, the original sequence stays visible.

## Interior

src/animation/Motion.tsx uses GSAP matchMedia scopes and per-section progress callbacks. The Hall overlaps the final hero viewport. The cover and three leaf planes rotate progressively around a shared hinge. The About anchor targets the readable pose. The six disciplines and rewards use staggered entrances. Chest state and FAQ state belong to React, independent of scroll. A size observer on rewards refreshes subsequent geometry when necessary.

The guide has equally spaced milestones. The stroke height equals clamped scroll progress multiplied by the active marker's center fraction. Null or missing IDs yield zero. Completed and upcoming styles depend only on indices. The scroll opens between 3% and 36%, holds through 69%, then closes by 98%. The rollers and paper clip share an edge variable. The pin and ink path follow the final opening fraction. The destination remains available independently when configured.

Reduced motion removes long pins, shows the final exterior, open book and open parchment, uses the configured timeline cap and disables decorative transitions. Very short landscape windows get static reading layouts for Hall and Grounds. Navigation and dialogs use browser focus handling. Controllers revert GSAP contexts, kill triggers and remove resize and media listeners on unmount.
