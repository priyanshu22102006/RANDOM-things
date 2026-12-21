# Collection and export checklist

Only the 183 JPEGs in Assets/ are delivered locally. See [ledger](01_PROJECT_ANALYSIS.md). Figma layers are export candidates. Check original resolution, isolation, rights and alpha before marking any item received.

## Collection rules

Each row identifies a proposed path under public/assets/ unless marked source. **M** mandatory, **R** recommended, **O** optional, **C** conditional on chosen method. **F** inspect/export from Figma, **A** original artwork or offline compositing, **U** obtain from organizers, **D** derive from approved masters. Dimensions are proposed pixels, budgets are compressed kB per file unless specified. A single size serves all breakpoints responsively. D/M pairs mean desktop and phone, choose tablet by composition and pixel budget. SVG dimensions are suggested viewboxes. All static unless marked sequence, rig or clip. Transparent means genuine alpha, including feathered edges.

|Check / priority|Path and purpose|Dimensions D/M, alpha|Target kB|Source|
|---|---|---|---:|---|
|[ ] M|loader/bat/bat.svg body and two separate wing groups for flight rig|240×120 transparent|12|A|
|[ ] M|hero/poster-{desktop,mobile}.webp first paint and loader atmosphere|1600×900 / 720×1080 opaque|100 / 55|D frame 001|
|[ ] O|loader/bat/flap-01.webp through 08 for detailed alternate sequence|320×160 transparent|10|A replace SVG only|
|[ ] M|hero/frames/{desktop,mobile}/hero-001.jpg … hero-183.jpg logical sequence, extension per tested winner|1920×1080 / approved 720×1080 crop opaque|60 / 30|D deduplicate by ledger|
|[ ] M|hero/typography/innofusion-4.webp gold title|1458×484 transparent, use mobile art if composition changes|120|F 6:187 and 6:246, prefer SVG if vector|
|[ ] M|hero/foreground/castle.webp towers, valley, rocks and near water cutout|1920×1080 / 720×1080 transparent|320 / 140|A|
|[ ] M|hero/background/sky.webp clean stars, distant hills and atmosphere behind all occlusions|1920×1080 / 720×1080 opaque|200 / 95|A or F 2:118 if matched|
|[ ] M|hero/background/moon.webp independent disc and halo|768 square transparent|85|A|
|[ ] C|hero/masks/castle-120.png etc. tracked silhouette for title occlusion only|same grid as frames, grayscale matte|35|A roto per moving pose|
|[ ] O|hero/overlays/mist.webp drifting haze|1024×512 transparent|50|A|
|[ ] O|transitions/smoke.webp scene veil|1024×512 transparent|60|A|
|[ ] M|great-hall/backgrounds/hall-{desktop,mobile}.webp empty hall|1920×1200 / 900×1500 opaque|300 / 160|F 9:198 or A remove baked book|
|[ ] M|great-hall/book/{front,inside,back}.webp hinged cover faces|720×960 each transparent edge|110|A|
|[ ] M|great-hall/book/{left,right,leaf-front,leaf-back}.webp blank page spread and turning sheet rig|720×960 transparent edge|90|A|
|[ ] M|great-hall/book/{spine,page-block}.webp depth and binding|100×960 transparent|35|A|
|[ ] R|great-hall/book/{closed,open}.webp pose references and static fallback|1440×960 transparent|180|A or F|
|[ ] O|great-hall/textures/{leather,paper}.webp tile if absent from faces|512 square opaque|45|A|
|[ ] C|great-hall/frames/book-001.webp etc. baked opening sequence|1280×854 / 720×480 transparent|80 / 38|A render 48–72 poses instead of rig|
|[ ] C|great-hall/models/book.glb animated opening clip with UVs and textures|normalized hinge, 1K maps, transparent scene|1800 total|A Blender alternative|
|[ ] R|great-hall/ornament.svg page corners|160 square transparent|8|F or A|
|[ ] M|tracks/artifacts/{ai-ml,web3,web-app,ar-vr,med-tech,open-innovation}.webp card art|640 square transparent|95|F 15:357|
|[ ] M|timeline/icons/{watch,hourglass,trophy}.webp milestone artifacts|480 square transparent|65|F 16:947/949/951|
|[ ] R|timeline/decorations/flourish.svg editorial trim|320×64 transparent|8|F 16:946|
|[ ] M|rewards/{first,second,third}/{closed,opening,open}.webp chest poses|720×560 transparent aligned|100|F 23:1747|
|[ ] M|enchanted-grounds/parchment/paper.webp deckled sheet with fold|1600×1000 / 800×1000 transparent|190 / 100|F 35:1566 or A|
|[ ] M|enchanted-grounds/rollers/{left,right}.webp wood, caps and curls|180×1100 transparent|55|F 35:1554|
|[ ] C|enchanted-grounds/parchment/seam.webp sealed roll center if rollers alone leave a gap|160×1000 transparent|40|F|
|[ ] M|enchanted-grounds/map/grounds-{desktop,mobile}.svg ink paths and labels|1600×1000 / 800×1000 transparent|100|F or A from verified references|
|[ ] M|enchanted-grounds/building/uem.webp isometric illustrated destination|720×540 transparent|100|A from U references|
|[ ] M|enchanted-grounds/markers/location.svg clear pin|48×64 transparent|4|F or original SVG|
|[ ] O|enchanted-grounds/models/uem.glb only for requested orbit|1K textures, transparent scene|1500 total|A verified model|
|[ ] M|faq/library-{desktop,mobile}.webp library atmosphere|1920×1200 / 900×1500 opaque|260 / 120|F 38:1642/1664|
|[ ] R|faq/archive.webp isolated illustration if separate|800 square transparent|110|F|
|[ ] M|footer/hall-{desktop,mobile}.webp archive backdrop, reuse hall if identical|1920×1080 / 900×1400 opaque|220 / 110|F 38:1648/1670|
|[ ] R|footer/welcome.svg ornament|600×100 transparent|15|F|
|[ ] M|branding/{event,uem,iem}.svg event, university and organizer marks|native proportions, 400 wide transparent|40|U official vectors|
|[ ] C|branding/partners/{slug}.svg approved additional organizers and sponsors|native proportions transparent|40|U|
|[ ] M|icons/{instagram,linkedin,x,discord,facebook}.svg social links|24 square transparent|4|F 38:1686 or official marks|
|[ ] M|fonts/{inter,cormorant-garamond,cinzel,montserrat}.woff2 used weights only|scalable, alpha N/A|65 per subset|U licensed web files, verify actual styles|
|[ ] M|source src/app/icon.png favicon|512 square transparent|40|D simplified event mark|
|[ ] M|source src/app/opengraph-image.jpg share preview|1200×630 opaque|200|A approved title and scenery|

## Art handoff

- **Loader** — Supply one original bat with left and right wing pivots marked and a silhouette readable over the opening sky. GSAP drives travel and CSS drives flapping. Transparent video adds codec and playback handling, PNG/WebP loops add requests, Lottie adds a player and 3D adds lighting and model cost. Use an eight-pose WebP alternative for detailed wings only. Generate background fade, counter, sparse sparks, vignette and transition black in code.
- **Hero** — For full independent movement replace the static foreground and changing background elements with synchronized numbered passes under foreground/desktop/, background/desktop/ and matching mobile/ directories. Supply camera registration, moon position, reflection and atmosphere separation, matching color space and enough painted overscan for maximum travel. Keep lossless layered masters outside deployment. Approve early, middle and late composites first. The cheaper static set supports only a matched late handoff. A matte alone only hides lettering. Review fine spires against light and dark plates.
- **Book** — Request front/back orientation, pivot coordinates, page thickness, matching closed/open poses and blank text areas. Supply narrative separately. For a baked sequence use one camera and consistent alpha. For GLB supply one reversible clip and a poster. Choose one production method. Use CSS for shadows, ambient particles and glow.
- **Grounds** — Request exact campus and entrance, official Google Maps share URL, marker coordinates on the drawing, licensed front and oblique photos, site layout, landmark labels and approved location wording. Trace a recognizable isometric illustration. A rendered model works if one exists. A photograph needs tonal integration, live geometry adds little to a fixed view. Export the sealed and open Figma boards as QA references, compose the roll from the same rollers at runtime. Generate shadows, reveal clip and wrinkles in lighting where possible.
- **Content** — Obtain approved event description, dates/time zone, registration mode and URL, rules, six track descriptions and actions, ordered milestones and activation owner, prizes and terms, sponsors/team targets, FAQ answers, archive URLs, public contacts with consent, social destinations and copyright line. Keep copy as text. Draw timeline guide, gold stroke, numbers, active/visited styles, accordion signs, focus rings, menu, arrows and button states in CSS or inline SVG.
- **Rights** — Record creator, source, allowed web use, attribution, expiry and approval for every master. Obtain permission for franchise artwork, castle likenesses, film stills, insignia, protected lettering or other borrowed work. Prefer original fantasy art. Check font redistribution and logo usage rights. Figma access alone establishes no publication rights.

## Proposed organization inside innofusion-web

~~~text
public/assets/
  loader/bat/
  hero/
    frames/{desktop,mobile}/
    foreground/  background/  masks/  typography/  overlays/
  transitions/
  great-hall/
    backgrounds/  book/  textures/  frames/  models/
  tracks/artifacts/
  timeline/{icons,decorations}/
  rewards/{first,second,third}/
  enchanted-grounds/{parchment,rollers,map,building,models,markers}/
  faq/  footer/  branding/  fonts/  icons/  shared/
src/
  app/                      metadata images
  assets/                   imported UI vectors and small static art
  config/                   sequence manifests and crop anchors
~~~

Braces mean alternatives or sibling directories. Create only populated paths. Lowercase kebab-case, three-digit frame suffixes, stable logical IDs. Keep addressable sequences and large art public. Import tiny interface SVGs and build-managed images from source, never duplicate both copies. Use versioned CDN directories for immutable sequences if traffic warrants, with appropriate cross-origin image access. Preload only selected poster and critical font, inline bat, then request the opening window. Defer every later chapter until near view. Never preload both variants.

## Proposed comparison commands only

From workspace root after approval, with cwebp available and fresh output directories. This is a trial crop, subject to composition review. The centered 720 × 1080 crop preserves native pixels but still loses side content. Reject it if it cuts important landmarks. Keep originals intact.

~~~bash
mkdir -p trials/{desktop,mobile}
for input in Assets/ezgif-frame-*.jpg; do
  id=${input##*-}
  id=${id%.jpg}
  cwebp -quiet -q 82 -m 6 -resize 1600 900 "$input" -o "trials/desktop/hero-$id.webp"
  cwebp -quiet -q 82 -m 6 -crop 600 0 720 1080 "$input" -o "trials/mobile/hero-$id.webp"
done
du -sb Assets trials/desktop trials/mobile
~~~

Compare against JPEG at equal displayed size and in motion. Prefer a clean master for encoding. Benchmark decode latency, total bytes, dark gradients and shimmer. Keep JPEG if WebP gains are negligible. AVIF is worth a still-image trial before any sequence use. Deduplicate final outputs via manifest without removing timing slots.
