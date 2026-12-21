# Delivery plan

## Proposed boundaries

~~~text
innofusion-web/
  public/assets/                    see report 03
  src/
    app/
      layout.tsx                    metadata, fonts, navigation, skip link
      page.tsx                      server-composed chapter order
      globals.css                   tokens, base dark background
    components/{navigation,dialog,accordion,button}/
    sections/
      loader/  hero/  great-hall/  tracks/  timeline/
      rewards/  enchanted-grounds/  faq/  archives/
    animation/
      scroll/                       media queries, refresh, scene registration
      transitions/                  shared darkness and handoff timing
    rendering/
      canvas/                       sizing, crop, composite and draw
      sequence/                     slot selection, decode queue, LRU cache
    assets/                         small imported artwork
    services/
      loading/                      critical readiness and recovery
      api/                          fetch, validation and error mapping
    config/                         manifest, motion ranges, milestone policy
    content/                        approved copy, dates and fallback data
    types/                          scene, contract and manifest types
    utilities/{accessibility,responsive}/
  tests/{unit,integration,e2e,visual}/
  .env.example                      names and nonsecret examples
  next.config.ts  tsconfig.json  eslint.config.mjs
  playwright.config.ts  vitest.config.ts
~~~

Each section owns its semantic view, CSS Module, client controller, motion settings and tests. Pass a scoped root, normalized progress, viewport metrics and motion preference to controllers. Return cleanup. Keep content server-renderable and frame state outside React. The page owns order and stable anchor IDs. Only adjacent scenes share transition progress. A new chapter should register its own geometry without edits to another chapter's timeline.

## Playback and readiness

1. Paint a dark CSS base and responsive frame 001 poster from initial HTML. Enhance with the loader only when script can run. Lock scroll using a shared, reference-counted mechanism that saves position and restores styles on completion, error or unmount. Preserve deep links and restored scroll. Animate the bat and brighten the poster independently of the counter.
2. Freeze a critical task list per device before starting. Include bat, primary font readiness, poster decode, manifest, opening unique frames (try 3 mobile or 6 desktop) and first successful canvas paint. Include title if immediately visible. Display floor(100 × completed weight / total weight) using fixed task units, reserving the final unit for paint. This measures preparation, not network bytes. Do not add speculative downloads to the denominator. Announce occasional status changes. On failure retry once, offer Retry and Continue with static view after a bounded wait (trial 8 seconds). Resolve failed tasks only when their fallback is actually ready. Keep content accessible even if every image fails. Reveal over the painted surface and then unlock.
3. Use native scroll with ScrollTrigger and one sticky stage per scrubbed scene. Avoid double pinning or transformed sticky ancestors. Start with about three viewport heights of hero travel and tune on touch devices. Clamp progress p to 0–1, desired slot = 1 + round(182 × p). Resolve through the duplicate manifest. Schedule at most one pending requestAnimationFrame draw, skip unchanged surfaces, redraw on resize. No per-frame React renders or independent smoothing timer.
4. Prioritize target, nearest neighbors, then likely direction. Start with 2 mobile or 4 desktop concurrent fetches and 1 or 2 concurrent decodes respectively. Abort stale requests, reject old generations after resize and close late unused bitmaps. Reverse priority on direction changes. Jump directly on fast seeks. Keep the closest ready image to target or the last good surface until replacement is ready. Never erase before successful draw. Retry missing slots with backoff, skip persistent failures and retain poster beneath canvas.
5. Use a byte-limited least-recently-used cache keyed by unique resource. Start at 24 MiB mobile (about eight 720 × 1080 frames) and 64 MiB desktop (eight 1080p frames). Reserve room for pending decodes within the limit. Protect current and next target, release evicted ImageBitmaps with close(), revoke object URLs and drop image references. Count all layers. A separate 390 × 844 canvas at DPR 1.5 costs about 2.83 MiB. Cap DPR initially at 1.5 mobile, 2 desktop and cap physical resolution to useful source detail. Reduce on sustained missed frames. These budgets exclude browser caches and compositor copies.
6. Use proportional cover scaling via max(view width/source width, view height/source height) and approved focal offsets. Use contain with atmospheric fill if cover clips critical content. Repaint immediately after backing-size changes. Prefer asynchronous ImageBitmap with decoded native image fallback. Native img alone suits static views but repeated source swaps complicate timing. Video saves transfer through temporal compression but reverse random seeking depends on keyframes and decoder latency. WebGL adds texture uploads and context recovery with little benefit for one opaque plane.
7. Test full-layer samples first. Composite sky, moon, accessible title artwork and transparent foreground in that order. CSS transformed planes driven by GSAP are sufficient for static layers. Canvas compositing keeps moving mattes registered. Use real 3D only for geometry changing with viewpoint. Trial a title fade around 45–70% of travel, adjust to clear the spires. Try upward shifts of 1%, 3% and 6% of stage height from far to near, with ≤3% scale drift. Keep the semantic heading outside the canvas. For late handoff align a layered still to its identical last frame, then start relative motion on additional scroll. Never slide an extracted castle over its baked duplicate.
8. Share a dark wrapper across hero and Hall. On exit lift and slightly shrink the castle, fade lettering, take a black overlay to full opacity and then reveal the prepared Hall below. Drive both directions from the same progress. If late, show the Hall's dark static reading layout without blocking scrolling. No extra transition movie.
9. Hall starts closed. Use perspective on the parent, rotate the cover around the binding, stagger double-sided leaves, hide backfaces and modulate contact shadows. Reveal real text as pages settle and keep a separate reading view on narrow screens. Two stills only permit a dissolve. CSS cannot bend paper continuously. Prefer a short baked sequence if curvature matters and bandwidth allows. For live viewpoint changes sample an animated GLB clip at progress × duration with lazy Fiber or Three, render on demand, dispose geometry, materials, textures and listeners on exit. Keep a static fallback.
10. Tracks enter by row without concealing controls. Chests reveal via click, Enter or Space with expanded state and readable results. No hover-only information.
11. Grounds trial ranges 0–40% open, 40–70% hold, 70–100% close. Compute openness from progress, inset each side by half the hidden width, translate rollers to the clip edges and rotate highlights. Keep internal map scale fixed. Activate the map hit area only when open and keep an equivalent keyboard-accessible official link outside the mask. Avoid nested links and focus loss when closing. Reverse by scrubbing the same curve.
12. FAQ headings contain buttons with aria-expanded and aria-controls, animated measured height, hidden collapsed content, visible focus and Enter/Space support. Refresh geometry after settle. Group archive links semantically. Desktop anchor navigation respects header offset and focuses destination. Mobile/tablet dialog traps focus, makes background inert, closes on Escape or selection and restores trigger focus on dismissal. Apply translucent backdrop blur only to the sibling overlay. Unlock before anchor navigation.

## Timeline configuration contract

|Owner|Proposed TypeScript data or calculation|
|---|---|
|content/milestones|Ordered readonly list of stable id, approved name, optional description and icon key|
|content/dates|Partial record by milestone ID with ISO instant and confirmed display zone or null. Missing renders “To Be Announced”|
|config/timeline|activeId typed from the ID union or null, maintained by developers|
|Pure selector|Earlier indices completed, matching active, later upcoming. Unknown or null means all upcoming and zero fill. Reject duplicates in tests|
|Controller|Measure marker distances along responsive SVG path after fonts and resize. Animate from lead-in toward configured marker on entry|
|CSS Module|Inactive guide, thin golden stroke, visible status labels and focus treatments|

Set stroke length to clamped reveal progress multiplied by path distance from start to the active marker. Include a short lead-in before the first marker. Scrolling to the bottom can never advance status. If Registration alone is active, the full reveal stops there. Advancing requires a configuration change. Keep every name and date visible even at zero progress. Test null, invalid, first, middle, last, reverse, wrapped dates and resized layouts.

## Integration agreement

Request the following before implementing any network behavior.

- Versioned REST contract or OpenAPI document, staging and production origins, resource paths, methods, example success and error bodies, status codes, nullability, identifiers, timezone and cache policy. Agree on generated or shared versioned TypeScript types and runtime validation ownership.
- Confirm external registration versus on-site form, required fields and constraints, team rules, consent and retention text, submission window, duplicate handling, retry/idempotency behavior and confirmation experience. Request test fixtures.
- Confirm which event and timeline fields are remote, update cadence and content owner. Keep activation developer-controlled. Validate incoming dates against known IDs. Render approved local content when offline and clearly indicate stale data when material.
- Confirm public access versus authentication, allowed frontend origins by environment, credentials, CSRF policy if using cookies, rate limits, error codes and escalation contact. Coordinate preflight and credential handling with [MDN CORS guidance](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS). Keep credentials and secrets server-side. Use HTTPS and server validation. Avoid logging form payloads.

Expose only a public API origin via NEXT_PUBLIC_API_BASE_URL for direct browser fetches. Configure per build or choose a runtime adapter if environments share one artifact. Use abortable fetch, check HTTP status, validate payloads and map failures to field or page messages. Retry safe reads only. Preserve form values and prevent duplicate submission. Never show success without acknowledgement. No backend request gates hero readiness.

## Performance and verification

Use matchMedia for breakpoint and reduced-motion changes. Scope GSAP contexts, revert owned triggers on unmount, cancel draws, disconnect observers and remove locks. Refresh after fonts, orientation and layout changes, coalescing resize events. Reserve aspect ratios and sticky heights, use stable mobile viewport units and clip decorative overflow locally. Prefetch later scenes roughly one viewport ahead. Suspend hidden tabs and release distant caches. Avoid full-screen animated filters. For reduced motion, data-saving or repeated decoder failures, offer static title, open book, visible timeline at cap, open map and normal document flow with no pinning or decorative loops.

Targets, pending real measurements: 60 fps (~16.7 ms) on capable devices, responsive touch and ~30 fps or better on mid-range phones, no blank draws, no sustained memory growth over five passes, no horizontal overflow. Trial first critical transfer under 500 kB mobile, measure initial JS separately and defer scene libraries where possible. Aim for LCP ≤2.5 s, CLS ≤0.1 and INP ≤200 ms at field p75. A long loader can hurt LCP even when visually polished.

Test Chromium, Firefox and WebKit plus physical iOS Safari and mid-range Android Chrome. Include 320, 390, 768, 1024 and 1440 px widths, landscape, 200% zoom, keyboard and screen reader, cold/warm cache, throttled CPU/network, offline, failed frames, deep links, back navigation, fast reversal and repeated remounts. Capture deterministic progress screenshots against Figma and traces for decode latency, dropped frames, heap and GPU pressure. Lighthouse lab runs supplement real journeys.

## Phase gates

All phases inherit the baseline stack after phase 1. Inputs list additional tools and artwork. Start contract discovery and licensing during phase 0. Bring device tests into the first rendering trial and prototype the hardest layered shot before commissioning all passes.

|Phase and prerequisite|Inputs|Deliverable and challenge|Test and exit criterion|
|---|---|---|---|
|0 Analysis|JPEGs, Figma, brief, Pillow|Four reports and gaps, distinguish states from pages|Reconcile ledger and scope, obtain implementation approval|
|1 Setup ← 0|Report 02 baseline|Strict app shell and CI, compatible peers|Clean install, lint, type check and production build pass|
|2 Art ← 1|Masters, WebP trial, crop anchors|Manifest, posters and sample passes, avoid generation loss|All 183 slots resolve, phone crops and rights approved|
|3 Foundation ← 1–2|Fonts, marks, CSS|Responsive layout and nav, focus and scroll locks|Keyboard, dialog, deep link and zoom pass|
|4 Loader ← 3|Bat, poster, GSAP|Readiness manager, avoid deadlock|Cold, failed and cached loads unlock with visible content|
|5 Hero ← 4|Variants, Canvas, ScrollTrigger|Renderer and bounded cache, random seeks|Forward, reverse and jump traces show no blanks or cache runaway|
|6 Depth ← 5|Title, plates and matte samples|Occlusion and relative motion, edge registration|Approve spires, title readability and reverse at three widths|
|7 Transition ← 6|Hall plate, CSS overlay|Shared fade, slow next scene|No seams or flash under reversal and throttling|
|8 Book ← 7|Book rig, copy, CSS perspective|Reversible opening and reading mode, backface control|Closed, midpoint and open poses align, text accessible|
|9 Journey ← 3, 8 for continuity|Track art, timeline data, SVG and chests|Cards, capped timeline and prize buttons, variable heights|All milestones visible, cap tests and touch reveals pass|
|10 Grounds ← 9|Map, rollers, campus and URL|Clip and reopen, avoid distortion|Marker remains aligned, verified destination works by keyboard and touch|
|11 Closing ← 10|FAQ, logos, contacts, archive links|Accordion, footer and remaining approved destinations|Focus, layout refresh and link audit pass|
|12 API ← contract and 3|Staging fixtures, fetch, optional Zod|Registration and event adapter, handle outage|Validation, duplicate submit, CORS and offline tests pass|
|13 QA ← 11–12|Playwright, physical devices, approved boards|Responsive and accessibility fixes, mobile viewport changes|Complete matrix above with no blocking issues|
|14 Release ← 13|Production assets, host, Lighthouse|Profile, tune caching, deploy preview, verify environment|Review budgets, metadata, links and rollback rehearsal before launch|

Prefer static export and CDN hosting if direct REST and build-time metadata suffice. Use precomputed image variants or a compatible image loader for static export. Choose a Next runtime if private server integration is required. Version assets, publish assets before HTML, retain previous manifests for rollback and smoke-test the production build. Monitor asset errors and field performance without personal data.

**Next decision** — Approve phase 1 separately. In parallel obtain rights-cleared masters, decide full-motion layers versus a late handoff, and request campus references, approved event data and the API agreement.
