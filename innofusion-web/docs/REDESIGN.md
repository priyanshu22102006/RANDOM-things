# InnoFusion 4.0 • Frontend redesign

## Baseline and implementation plan

The previous browser captures show the title and registration on a strong castle composition, followed by a mostly empty valley and long institutional copy. The source fades out the castle before the Hall appears, forces all document images to eager loading and requests a 21.8 MB book bundle during startup. The existing six illustrations, book sequence, signed-off map destination, chest hinges and native dialogs are worth keeping.

1. Make the castle and Hall share the same painted background at the sticky boundary. Shorten the approach and book travel while keeping all frame cues reversible.
2. Budget image resolution, remove the eager sweep and load the book near its chapter.
3. Connect the opening seal to actual preparation, add atmosphere and refine the Hall.
4. Use one lazy WebGL stage for selectable disciplines with original art fallback.
5. Separate the celestial guide from event status. Refine rewards, venue, archives and navigation.
6. Run type, lint, unit, build and browser checks, recording any gaps.

[Existing Chrome captures at 1440, 768 and 390 pixels](previews/baseline/overview.jpg) were preserved before edits. Local TCP listening failed with EPERM and no existing HTTP preview was running. These captures are prior runs, not new verification.

## Executive summary

The existing Next.js page has been updated in place. The opening now uses overlapping environments and roughly 30% less desktop travel. Six procedural 3D artefacts share one viewer. Registration, venue directions, chapter links and discipline details remain independent of the 3D renderer. No backend or deployment was added. The build passes. Browser sign-off and organizer approval are outstanding.

## Changes by scene

| Area | Implementation |
| --- | --- |
| Loader and opening | The gold seal follows actual settled preparation groups. Skip and Escape work during preparation. Data saving bypasses the film. The supplied castle, moon, title and moving footage remain in use. Layered haze, reflection shimmer, window highlights, dust and a title sweep follow the existing artwork. |
| Castle and Hall | A common interior image covers the handoff. Scroll reveals the book, candlelight, concise participant copy, 30 hours, six tracks, UEM Kolkata and the continuation action. Closing releases a short particle effect. |
| Tracks | Buttons, arrows and swipes select the orb, interlinked rings, turning book, dimensional mirror, elixir or compass. Lighting and model orientation respond to the pointer. Questions in the detail modal are design prompts, not official challenges. |
| Timeline | A pocket watch and hourglass frame a single pending notice. A moving SVG point has no effect on real event status. The milestone schema and activation cap remain available. |
| Prizes | The existing projected hinges and artwork remain in second, first, third order on desktop. Lock light, shadows, rank-specific reflected light and a delayed reveal reinforce opening. Prize values are still unset. |
| Venue | The original New Town illustration and configured Google Maps URL are intact. A printed-campus cutout lifts on interaction. The seal opens venue details. Animated footprints are decorative. The map viewer zooms from 100% to 400% and supports keyboard scrolling. |
| FAQ and footer | The feather and spellbook respond to the accordion. Active questions have a gold marker. The closing scene reuses the castle with clouds. Placeholder logos and unavailable social actions are hidden. Configured earlier editions retain their names. |
| Navigation | Nine section destinations, current-location state, menu dismissal, keyboard focus, registration access and a native return to the opening without replaying the film. |

## Architecture and dependencies

See [the motion and resource lifecycle](ANIMATION_ARCHITECTURE.md). The page retains Next.js 16.5.3, React and React DOM 19.3.1, TypeScript, CSS Modules and GSAP. Added three 0.182.0 and @react-three/fiber 9.8.2 with @types/three 0.182.0 for development. The installed Fiber peer range accepts React 19.3.1. npm resolved one copy of React across the page and scene. The 3D code is split from the initial HTML scripts. The largest renderer chunk measured 894,798 bytes on disk and 238,596 bytes with local gzip. Its actual transfer depends on hosting.

### New files

- src/animation/navigation.ts and src/rendering/quality.ts
- src/sections/Tracks.tsx, src/three/Stage.tsx and src/three/Artefacts.tsx
- scripts/appearance-budget.mjs, this report and the preserved captures under docs/previews/baseline/

### Modified files

- package.json, package-lock.json and README.md
- src/animation/Motion.tsx, depth.ts, hero.ts and journey.ts
- src/app/page.tsx, globals.css, chapters.css and depth.css
- src/components/Common.tsx, src/config/event.ts, src/config/timeline.ts and src/content/copy.ts
- src/rendering/book.ts and heroAssets.ts
- src/sections/Archives.tsx, Chapters.tsx, Hero.tsx, PrizeChest.tsx, hero.module.css and prizeChest.module.css
- tests/site.spec.ts, performance.spec.ts and unit.test.ts
- docs/ANIMATION_ARCHITECTURE.md and docs/REPLACEMENT_GUIDE.md

No changes to the parent asset set, original masters, exports, published artwork or Google Maps destination were required.

## Measurements and scope

| Metric | Before | After |
| --- | ---: | ---: |
| Desktop distance to Tracks, derived at 1440 × 900 | 8.2585 viewports | 5.758 viewports |
| Selected still and three planes, 1440 × 900 at 1× | 2,867,600 bytes | 699,288 bytes |
| Raw decoded RGBA for those four images | 506.25 MiB | 31.64 MiB |
| One sequential Sharp decode trial for those files | 404 ms | 39 ms |
| Selected still and three planes, capable 1470 × 739 at 2× | 2,867,600 bytes | 1,955,354 bytes |
| Raw RGBA for that higher-density case | 506.25 MiB | 126.56 MiB |
| Startup book bundle on a normal connection | 21,781,206 bytes requested | 0 bundle bytes |

Run `node scripts/appearance-budget.mjs` to reproduce the offline measurements. Desktop distance uses the sum of the two CSS travel lengths plus one viewport. The image figures use the encoded files for the selected tier and the byte lengths of their decoded RGBA buffers. Local decode timing varies with hardware and file cache. It does not measure browser time to interactive. Images, videos, scripts, browser caches and GPU copies contribute separately. The initial HD poster can also be fetched before a UHD upgrade. The 342 MiB public archive was deliberately retained. Later scrolling can request individual book frames, so the startup saving does not represent a guaranteed saving across a full visit.

## Screenshots and verification

These are previous production captures preserved as a baseline. No post-change screenshots were produced.

| Existing view | Desktop | Tablet | Mobile |
| --- | --- | --- | --- |
| Hero | [1440](previews/baseline/1440/hero.jpg) | [768](previews/baseline/768/hero.jpg) | [390](previews/baseline/390/hero.jpg) |
| Transition | [1440](previews/baseline/1440/valley.jpg) | [768](previews/baseline/768/valley.jpg) | [390](previews/baseline/390/valley.jpg) |
| Hall | [1440](previews/baseline/1440/hall.jpg) | [768](previews/baseline/768/hall.jpg) | [390](previews/baseline/390/hall.jpg) |
| Venue | [1440](previews/baseline/1440/map.jpg) | [768](previews/baseline/768/map.jpg) | [390](previews/baseline/390/map.jpg) |

| Check | Result |
| --- | --- |
| npm run check and npm run lint | Passed |
| npm run test | 10/10 passed, including 1,001 opacity samples, all 240 book positions and both quality tiers of each of six animated models. The scene test uses the real Fiber reconciler and an inert renderer. |
| npm run build | Passed. The root page was statically generated. |
| Generated HTML inspection | All 45 anchor and control references resolved, no duplicate IDs, and all 22 directly referenced local asset paths existed. |
| npm run e2e -- --list | 32 tests discovered. |
| npm run e2e | Blocked before the first test. Local TCP binding returned EPERM on 127.0.0.1 port 3212. Direct startup also failed on port 3213. No existing HTTP preview was available. |

## Release assessment

**Ready for browser review. Public release remains pending.** The tests are set up for Chrome with desktop, tablet, phone and short landscape cases, including captures at intermediate scroll positions. Run the production build, then `npm run e2e -- site.spec.ts` and `npm run e2e -- performance.spec.ts` separately on a machine that permits local HTTP. The suite writes captures to test-results. Review the transition in both directions, touch gestures, registration, zoom, modal focus, WebGL loss and restoration, reduced motion, autoplay and network failures. Confirm Firefox, Safari, physical mobile behavior, screen reader experience, console output and sustained memory use independently. Current FPS, LCP, layout shift, actual network transfer and browser GPU usage were not measured. No performance target is certified.

The environment uses layered artwork for the castle, Hall and map. Water and lens illumination are stylized overlays, the mirror uses nested geometry, and the chests use projected hinges. No full architectural walkthrough or fluid simulation is implied. The venue drawing remains illustrative. Verify rights and accuracy before publishing.

The organizer still needs to confirm dates, registration URL and process, milestones, problem statements, prize values, eligibility, team size, fees, packing list, judging rules, contact details, sponsor information, social links and previous-edition URLs. Supply approved university, organizer and sponsor marks if those logos should appear. No additional 3D assets are required for this implementation. See [the organizer guide](REPLACEMENT_GUIDE.md).
