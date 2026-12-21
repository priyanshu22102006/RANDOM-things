# Technology and installation decision

**Select Next.js App Router, React, strict TypeScript, CSS Modules, GSAP with ScrollTrigger and browser Canvas 2D.** Keep visible text and links in statically generated HTML. Hydrate small interactive sections. Native scrolling is the baseline.

|Decision|Next.js + React + TS|Vite + React + TS|
|---|---|---|
|Discovery|Pre-render headings, FAQ, metadata and share tags at build|Default SPA needs a separate prerender strategy for equivalent initial content|
|Runtime|Hydration and server/client boundaries require discipline|Simple browser entry with a smaller conceptual surface|
|Animation|Client effects after mounting, lazy scene chunks|Same browser renderer and frame budget, straightforward imports|
|Backend|REST direct or optional server adapter|REST direct or separate proxy|
|Hosting|Static export if all data fits build/client fetch, otherwise Next runtime|Simple static hosting with route fallback if needed|
|Maintenance|Conventions for layouts and future archive pages, added upgrade cost|Less setup for one page, more choices as routes and metadata grow|

The public event benefits from discoverability and usable HTML while images load. Both platforms can deliver identical scrub performance. Choose Vite instead if a client-only microsite becomes the objective. Avoid request-time rendering for decorative scenes.

## Technology review

Required means part of the selected architecture. Recommended tools improve delivery. Optional items have a specific adoption condition. Skip items add no current benefit.

|Tool and scope|Decision and benefit|Cost, integration and simpler option|
|---|---|---|
|TypeScript throughout|Required for contracts and scene state|Build checks only, validate external JSON separately. JS with JSDoc is lighter to set up|
|React UI|Required for sections and controls|Hydration costs CPU. Keep frame counters in refs. Static HTML suffices for copy|
|Next.js site|Required for pre-render and metadata|Framework conventions and JS overhead. Vite for SPA|
|Vite|Skip as application builder|Fast local iteration, adds duplicate pipeline here. Let Vitest manage its own tooling|
|Tailwind CSS layout|Skip|Build-time utilities work with Next but bespoke masks need CSS anyway. Avoid second style system|
|CSS Modules sections|Recommended scoped responsive rules|Built in, no styling runtime. Global CSS for shared tokens|
|GSAP scenes|Required reversible timelines|Loads client JS. Scope to scene, use CSS for hover|
|ScrollTrigger pinned sections|Required scroll mapping and refresh|Included in GSAP. Geometry recalculation costs layout. Sticky alone for simple holds|
|Lenis|Skip simulated smoothing|Another animation clock and touch/focus tuning. Native scroll|
|Motion|Skip component transitions|Overlaps GSAP, extra runtime. CSS transitions|
|CSS animations|Recommended bat wings and buttons|Prefer transform and opacity. Avoid independent loops on scrubbed scenes|
|Web Animations API|Optional isolated playback|Native but manual lifecycle. CSS for simple effects|
|Canvas 2D hero|Required predictable frame swaps|Memory scales with pixels. Keep accessible text outside. Native poster fallback|
|ImageBitmap hero|Recommended async decode where available|Explicit release and browser variance. HTMLImageElement.decode fallback|
|WebGL|Skip unless shader effects justified|Context loss and GPU memory. Canvas compositing|
|Three.js book|Optional real curved geometry|Large lazy chunk, lighting and disposal. CSS hinges first|
|React Three Fiber|Optional declarative Three scene|Matches React 19, adds reconciler. Direct Three for isolated scene|
|Drei|Optional GLB helpers with Fiber|Import only needed helpers. Native Three loaders otherwise|
|Blender art pipeline|Optional book rig or campus render|Offline authoring time, no client cost for exports. Layered illustration first|
|React Hook Form registration|Optional complex field groups|Client dependency, fewer controlled updates. Native forms first|
|Zod API boundary|Recommended once contract exists|Runtime parsing and bundle cost. Generated validators if already shared|
|Fetch REST|Recommended built in|Check status and abort manually. Standard forms for simple submit|
|Axios|Skip|Interceptors add dependency. Typed fetch wrapper|
|TanStack Query|Skip until repeated live data|Caching and invalidation overhead. Build snapshot plus fetch|
|ESLint source|Recommended Next rules|CI time only. Compiler alone misses hook mistakes|
|Prettier source|Recommended predictable diffs|Editor or CI time only. Editor defaults otherwise|
|Git project|Recommended history|Binary growth, exclude masters. Manual snapshots lack review history|
|GitHub team|Optional PRs and CI|Hosted access and CI cost. Existing Git remote fine|
|Playwright journeys|Recommended cross-engine tests|Browser downloads and CI time. Manual real-device checks still needed|
|Vitest logic|Recommended pure frame, cache and milestone tests|Dev runner overhead. Node test runner for minimal setup|
|Lighthouse release|Recommended Chrome lab audit|Variable results, no runtime cost. DevTools traces for scrub issues|

## Installation reference

Read-only Ubuntu 26.04 inspection and [npm registry](https://registry.npmjs.org/) package metadata snapshot, 21 Dec 2026. Commands are proposals only. Versions are candidates based on engine and peer ranges, without a clean installation test. Compare [Next installation guidance](https://nextjs.org/docs/app/getting-started/installation). All npm packages below are absent locally. No global project tools showed under the active npm except npm itself. Built-in APIs and CSS Modules need no install.

### A. System

|Tool / status|Purpose and compatibility|Command if missing|
|---|---|---|
|Node.js 26.5.0 present, required|Matches listed engines, align CI|source ~/.nvm/nvm.sh && nvm install 26.5.0|
|npm 11.17.0 present, required|One lockfile, leave available pnpm 11.25.0 unused|npm install -g npm@11.17.0|
|Git 2.53.0 present, recommended|Version control|sudo apt install git|
|Python 3.14.4 + Pillow 12.1.1 present, optional|Inspection, WebP support confirmed|sudo apt install python3 python3-pil|
|Google Chrome 159.0.8154.107 present, recommended|Lighthouse host|sudo apt install google-chrome-stable (configured Google repository)|
|webp 1.5.0 absent, optional|cwebp batch comparison|sudo apt install webp|
|ffmpeg 8.0.1 absent, optional|Only for new video master|sudo apt install ffmpeg|
|blender 5.0.1 absent, optional|Offline rigging and rendering|sudo apt install blender|

System package commands follow repository updates. Optional Ubuntu versions reflect local apt candidates. GitHub needs no local package.

### B. Core and conditional integration

|Package version|Use and compatibility|Command|
|---|---|---|
|next 16.5.3, react and react-dom 19.3.1|Required, paired renderer, Next requires Node ≥20.9|npm i -E next@16.5.3 react@19.3.1 react-dom@19.3.1|
|typescript 6.0.3, @types/node 26.6.12, @types/react 19.3.4, @types/react-dom 19.3.0|Required dev types aligned to runtime majors. eslint-config-next excludes TS ≥6.1 including registry latest 7.1.2|npm i -DE typescript@6.0.3 @types/node@26.6.12 @types/react@19.3.4 @types/react-dom@19.3.0|
|zod 4.6.7|Optional contract parsing with strict TS|npm i -E zod@4.6.7|
|react-hook-form 7.94.0|Optional registration, React ≥18|npm i -E react-hook-form@7.94.0|

### C. Animation

|Package|Use|Command|
|---|---|---|
|gsap 3.15.1|Required, register bundled ScrollTrigger on client|npm i -E gsap@3.15.1|

### D. Optional 3D only after device trial

|Package|Compatibility|Command|
|---|---|---|
|three and @types/three 0.187.0|Match renderer and types for GLB|npm i -E three@0.187.0 && npm i -DE @types/three@0.187.0|
|@react-three/fiber 9.8.2|React 19 below 19.4 and Three ≥0.156|npm i -E @react-three/fiber@9.8.2|
|@react-three/drei 10.7.9|Fiber 9, Three ≥0.159, React 19|npm i -E @react-three/drei@10.7.9|

### E. Recommended development tools

|Packages|Compatibility and use|Command|
|---|---|---|
|eslint 10.17.0, eslint-config-next 16.5.3|Flat config, Next version aligned|npm i -DE eslint@10.17.0 eslint-config-next@16.5.3|
|prettier 3.10.3|Separate formatter|npm i -DE prettier@3.10.3|
|vitest 5.1.2|Pure TS tests, supports Node 26|npm i -DE vitest@5.1.2|
|@playwright/test 1.66.1|Node ≥20, install matching browsers|npm i -DE @playwright/test@1.66.1 && npx playwright install|
|lighthouse 13.9.1|Chrome and Node ≥22.19|npm i -DE lighthouse@13.9.1|

### Ordered baseline after approval

Use a fresh lowercase app directory inside the workspace to avoid npm naming and existing asset conflicts. Keep Assets untouched. Prefer manual Next setup in this directory so the chosen versions stay explicit.

~~~bash
mkdir innofusion-web && cd innofusion-web
npm init -y
npm pkg set private=true --json
npm pkg set scripts.dev="next dev" scripts.build="next build" scripts.start="next start" scripts.lint="eslint ." scripts.check="tsc --noEmit"
npm i -E next@16.5.3 react@19.3.1 react-dom@19.3.1 gsap@3.15.1
npm i -DE typescript@6.0.3 @types/node@26.6.12 @types/react@19.3.4 @types/react-dom@19.3.0
npm i -DE eslint@10.17.0 eslint-config-next@16.5.3 prettier@3.10.3 vitest@5.1.2 @playwright/test@1.66.1 lighthouse@13.9.1
npx playwright install
npm ls
~~~

Then configure strict TS, Next layout and ESLint before lint, type and build checks. Resolve peer issues without forced installation. Commit the lockfile and use npm ci in CI. Add conditional packages only when their phases require them.
