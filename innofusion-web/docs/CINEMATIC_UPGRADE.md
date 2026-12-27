# InnoFusion 4.0 cinematic upgrade

The existing Next.js frontend builds successfully. The event copy and configuration match the saved source. Browser review remains open. No dependencies, original artwork, masters, API boundaries or event inputs changed. Nothing was deployed or committed.

## Before and after

| Area | Previous behavior | Updated behavior |
| --- | --- | --- |
| Entrance and hero | The wordmark waited for scrolling. A fresh navigation could replay the film. | Bats follow varied paths through layered mist. The existing 6.29-second movie targets 3.45 seconds of playback. After the film settles, the original title catches a light sweep. The remaining content follows scroll. Skip and repeat visits use the poster. |
| Valley | A long dissolve put the Hall over the landscape while the caption was visible. | Near ridges rise faster than the scenery. Mist and shadow close over the valley, followed by architecture and warm light. The same calculation runs in reverse. |
| Great Hall | Moving the whole layout could scale the book to zero on short screens. | The book floats separately. A resize observer measures excess lines and moves the article only as far as needed. Paragraph one has an earlier reading position on small screens. The original 240 positions, captions and bounded frame cache remain intact. Page light follows the opening and closing. |
| Disciplines | The six models used a common star field. | Arched shelves, a dial, changing light, brass materials and a short camera move frame the selected object. Arrow keys join swipe, manual and previous/next selection. One lazy canvas remains. |
| Timeline and prizes | The tracer looked similar to the event line. Chests shared the sky treatment. | The tracer is lavender. The pending arc has no gold path. A slow astronomical dial, watch and falling grains frame the notice. Stone arches, warmer reflection, lock light and weighted hinges distinguish the vault. |
| Venue, FAQ and footer | The map appeared against the sky. The FAQ used a dark gradient. | A textured desk and moving brass edges frame the unchanged illustration. Footprints and campus lift follow the opening. Shelves, localized light and an owl response accompany the FAQ. The castle returns behind the archive links. |
| Controls and performance | Button corners varied. Compact devices still mounted WebGL. | Rounded actions, a frosted native menu, focus cues, three quality tiers and deferred room layers. Low-power devices get static track illustrations. Reduced motion retains natural reading layouts. |

![Calculated exposure of the castle, dark pass and interior](previews/threshold-comparison.svg)

The diagram samples 201 positions from each version. It represents scene contributions derived from the animation code. [Archived hero](previews/baseline/1440/hero.jpg), [valley](previews/baseline/1440/valley.jpg) and [Hall](previews/baseline/390/hall.jpg) captures predate this run. Fresh before-and-after browser screenshots could not be acquired.

## Verification

| Check | Result |
| --- | --- |
| TypeScript, ESLint and production build | Passed on Node 22.20.0. Next generated the static route. |
| Vitest | 12/12 passed. Includes 1,001 transition samples, reverse seeking, every book position, configured milestone caps, event data and six Fiber models on both rendering tiers using an inert renderer. |
| Content | The cached build contained outdated links. The baseline came from the pre-edit source. After rebuilding, the text, labels and destinations in 12 regions matched, including hidden dialogs and FAQ answers. Only the generated copyright year is normalized. Separate fixtures cover all six descriptions and prompts, guardian names, FAQ data and the exact Google Maps URL. |
| Browser and performance suites | Both commands were attempted. Localhost binding returned EPERM on port 3212 before any of the 42 Playwright tests ran. Direct startup on port 3291 was also denied. Chrome could not launch in the runner and the browser disallowed a local file preview. No verified FPS, LCP, CLS, INP, browser transfer or GPU results. |
| Responsive coverage | Offline line wrapping with the bundled Inter font indicated room for each Hall paragraph in its respective stage at all sizes below. This estimates text fit only. Visual clipping, pointer behavior, WebGL, hydration, sticky handoffs and device performance still need browser testing. |

Requested estimates and Playwright cases cover 320×568, 360×640, 375×667, 390×844, 412×915, 430×932, 768×1024, 1024×768, 1280×720, 1366×768, 1440×900, 1536×864, 1920×1080 and 2560×1440, plus 568×320 and 844×390 landscape.

### Offline measurements

One sequential Sharp trial of the unchanged poster and three planes measured 699,288 bytes and 40 ms for HD, 766,748 bytes and 37 ms for portrait, and 1,955,354 bytes and 111 ms for UHD. These are local file and decode measurements. The three additional SVGs total 6,741 bytes. The original 8K set remains offline.

## Changed files

- Motion and rendering in `src/animation/{Motion.tsx,depth.ts,hero.ts,journey.ts}`, `src/rendering/quality.ts`, `src/three/{Artefacts.tsx,Stage.tsx}`
- Layout and controls in `src/app/{layout.tsx,globals.css,chapters.css,depth.css}`, new `src/app/rooms.css` and `src/components/Common.tsx`
- Sections in `src/sections/{Hero.tsx,Chapters.tsx,Tracks.tsx,Archives.tsx,hero.module.css,familiar.module.css,prizeChest.module.css}`
- New original assets in `public/assets/rooms/{stacks.svg,meridian.svg,vault.svg}`
- Tests and capture tools in `tests/{unit.test.ts,site.spec.ts}` and `scripts/screens.mjs`. New files include `tests/{page-copy.json,event-copy.json}` and `scripts/verify-copy.mjs`
- Documentation in `README.md`, `docs/ANIMATION_ARCHITECTURE.md`, this report and `docs/previews/threshold-comparison.svg`

## Local use

From the existing `innofusion-web` directory, run `npm run dev -- -H 127.0.0.1` and open [localhost:3000](http://127.0.0.1:3000). Use a fresh tab with no inherited session to replay the entrance. The existing dependencies are sufficient. A clean checkout requires `npm ci`.

For verification, run the following in order. The Playwright suites start their own production server and require Google Chrome.

```sh
npm run check
npm run lint
npm test
npm run build
node scripts/verify-copy.mjs
npm run e2e -- site.spec.ts
npm run e2e -- performance.spec.ts
```

For the full pose gallery, run `npm run start -- -H 127.0.0.1` on port 3000 after building. Run `node scripts/screens.mjs` in another terminal. It saves a new timestamped gallery under `docs/previews/`. The registration URL, schedule, prizes and other pending fields still need organizer confirmation before publication.
