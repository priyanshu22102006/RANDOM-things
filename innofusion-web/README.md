# InnoFusion 4.0

A single pre-rendered event page with reversible exterior footage, an opening book, tracks, a developer-controlled timeline, interactive treasure chests, a campus scroll and the Knowledge Chamber. No backend, paid service or API key is required to preview it.

## Local use

Use Node 26.5 and npm 11.17 as tested. From innofusion-web run

~~~sh
npm ci
npm run dev -- -H 127.0.0.1
~~~

Open [localhost:3000](http://localhost:3000). Scroll to bring the castle and moon into view. Use the Explore action to reach the open reading view. Press Tab to focus Scroll to Discover. The navigation and skip link become available once scrolling starts.

## Build and verification

~~~sh
npm run build
npm run check
npm run lint
npm test
npm run e2e -- site.spec.ts
npm run e2e -- performance.spec.ts
npm run start -- -H 127.0.0.1
~~~

The Playwright suites use installed Google Chrome and start a temporary production server at 127.0.0.1 port 3212. Run the performance sample separately for more consistent measurements. Formatting uses npx prettier --write src tests scripts/*.mjs. Build before the first standalone type check so Next generates framework declarations. Keep package-lock.json.

## Code map

- src/app owns App Router composition, metadata and shared styling. The hero uses a dedicated CSS Module.
- src/sections and src/components contain the semantic chapters, dialogs and shared navigation.
- src/animation manages GSAP ScrollTrigger with native sticky stages. src/rendering contains the Canvas engine and frame manifest. src/utilities contains pure progress math.
- src/config and src/content hold organizer-editable inputs. src/types and src/services define the optional TypeScript API boundary.
- public/assets contains web assets. originals holds art sources outside the served tree. The parent Assets folder is input to offline processing only.
- scripts contains asset preparation and verification. tests contains Vitest and production Playwright checks.

## Before publishing

Read [replacement instructions](docs/REPLACEMENT_GUIDE.md) for the empty registration and map URLs, schedule, logos, links and content. Review [provenance](docs/ASSET_MANIFEST.md), [animation behavior](docs/ANIMATION_ARCHITECTURE.md) and [verification results](docs/IMPLEMENTATION_REPORT.md). This repository contains a working frontend with unconfirmed event inputs. It has not been deployed.
