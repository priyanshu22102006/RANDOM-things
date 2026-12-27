# InnoFusion 4.0

A single pre-rendered event page with a layered exterior scene, an opening book, tracks, a developer-controlled timeline, interactive treasure chests, a campus scroll and the Knowledge Chamber. No backend, paid service or API key is required to preview it.

## Local use

Use Node 26.5 and npm 11.17 as tested. From innofusion-web run

~~~sh
npm ci
npm run dev -- -H 127.0.0.1
~~~

Open [localhost:3000](http://localhost:3000). The bats fly away and the clouds part automatically. The mountains slide in and the castle and moon rise automatically. Press Escape or select Skip intro to go directly to the landscape. The event title appears automatically. Scroll for navigation and registration status. Subsequent visits in the same tab skip the film. Select Scroll to discover to jump to the finished hero. Explore the event takes you to the open book. Select a discipline or swipe between artefacts. The WebGL scene loads when the display enters view. Reduced motion uses static scenes. See the [cinematic upgrade report](docs/CINEMATIC_UPGRADE.md) for measurements and verification limits.

## Build and verification

~~~sh
npm run build
node scripts/verify-copy.mjs
npm run check
npm run lint
npm test
npm run e2e -- site.spec.ts
npm run e2e -- performance.spec.ts
npm run start -- -H 127.0.0.1
~~~

The Playwright suites use installed Google Chrome and start a temporary production server at 127.0.0.1 port 3212. Run the performance sample separately for more consistent measurements. Formatting uses npx prettier --write src tests scripts/*.mjs. Build before the first standalone type check so Next generates framework declarations. Keep package-lock.json.

## Rebuild the landscape

The [silent 8K master](exports/InnoFusion-Landscape-8K-SR.mp4) is a 7680 × 4320 neural upscale of the supplied 1080p clip. Set `VIDEO` to the original MP4 path. For the offline export, install NumPy and PyTorch (tested with 2.9.1) and use FFmpeg with libx265. The renderer uses Metal on supported Macs and otherwise runs on the CPU. The website needs only the generated assets.

~~~sh
curl -fL https://github.com/xinntao/Real-ESRGAN/releases/download/v0.2.5.0/realesr-animevideov3.pth -o /tmp/innofusion-realesr-animevideov3.pth
python3 scripts/restore-landscape.py "$VIDEO" /tmp/innofusion-realesr-animevideov3.pth
node scripts/landscape-frames.mjs
node scripts/layers.mjs
~~~

The first script checks the video and model hashes, removes the corner mark and runs [Real-ESRGAN](https://github.com/xinntao/Real-ESRGAN) on all 240 frames. The model estimates edges and fine detail from the original pixels. The remaining scripts generate the sequence and aligned depth layers in `public/assets/hero/landscape`. The previous spline upscale remains available through `scripts/landscape-8k.sh`.

The live entrance uses the restored video plus the supplied still. Set `ART` to the original `Gradient_background_01d6fb76_2K.jpg` and run `bash scripts/entrance.sh "$ART"` after rendering the master. This creates the silent intro clips and all matching posters and depth layers under `public/assets/hero/arrival`. FFmpeg needs libx264 and libx265. The separate landscape frame sequence is retained for reference and does not load in the browser.

The player requests individual book frames near the Hall. The older compressed bundle is retained for offline use. Run `node scripts/appearance-budget.mjs` to compare landscape tiers.

## Code map

- src/app owns App Router composition, metadata and shared styling. The hero uses a dedicated CSS Module.
- src/sections and src/components contain the semantic chapters, dialogs and shared navigation.
- src/animation manages GSAP ScrollTrigger with native sticky stages. src/rendering handles landscape resolution and the book animation. src/utilities contains pure progress math.
- src/config and src/content hold organizer-editable inputs. src/types and src/services define the optional TypeScript API boundary.
- public/assets contains web assets. originals holds art sources outside the served tree. The parent Assets folder is input to offline processing only.
- scripts contains asset preparation and verification. tests contains Vitest and production Playwright checks.

## Before publishing

Read [replacement instructions](docs/REPLACEMENT_GUIDE.md) for the registration URL, schedule, logos, links and content. Review [provenance](docs/ASSET_MANIFEST.md), [animation behavior](docs/ANIMATION_ARCHITECTURE.md) and [current verification results](docs/CINEMATIC_UPGRADE.md). This repository contains a working frontend with unconfirmed event inputs. It has not been deployed.
