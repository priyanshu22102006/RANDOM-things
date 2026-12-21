# Organizer handoff

## Brand and copy

1. Put official files in public/assets/branding. Change event, university, organizer and sponsor in src/config/event.ts to the new filenames. Logo slots contain the image without stretching. Use transparent art with suitable internal padding. Update the fallback alt labels in src/components/Common.tsx if the marks need exact organization names. The app icon is a generic spark at src/app/icon.svg.
2. Set event.date, event.timezone and event.registrationUrl in the same config. Use an approved display date including zone when relevant. The timezone field is reserved for future structured API dates. The current UI displays provided strings literally. An empty registration URL opens an information dialog. The event description is in src/sections/Chapters.tsx, the invitation in Hero.tsx and the search description in src/app/layout.tsx.
3. In src/config/timeline.ts replace the five generated placeholders with ordered objects containing unique id, name, date, description and icon. Use null for unknown dates and unused icons. Set activeId to the exact approved ID. For example, with the supplied IDs, stage-1 caps progress at the first dot. Null leaves every stage upcoming. Update the schedule-pending caption in Chapters.tsx when confirmed.
4. Set event.prizes in first, second and third place order, including currency and separators. Edit tracks and questions in src/content/copy.ts. Keep visible track names synchronized with full competition terminology. Replace the problem-statement notice in Chapters.tsx when the descriptions are approved.
5. Set event.mapsUrl to the verified official Google Maps share URL. Both the open scroll and independent location link use it. Until then no external map is guessed. Replace public/assets/art/map.webp with a verified composite if supplied. Keep the existing 1376 × 768 transparent margins and centered campus, or adjust .paper and the SVG marker coordinates in Grounds. The Figma sketch is illustrative.
6. Fill event.social and event.editions with approved URLs. Empty values remain plain labels. event.contacts accepts a list of approved public name and href pairs. Use consented contact details only. Add any additional social SVG under public/assets/art using the config key as its basename. The Sponsors and Team anchors currently point to the archive columns.

## Artwork pipeline

Production uses checked-in derivatives. Running these scripts regenerates them. Save custom edits to masters first. From the project root, with dependencies installed, run

~~~sh
node scripts/assets.mjs
node scripts/layers.mjs
python3 scripts/lettering.py
node scripts/inventory.mjs
~~~

The first script needs the original ../Assets sequence and individual exports in originals. The layers script assumes the same final camera pose and trace. For different footage redo its matte, crop, frame count and progress math, then test reverse motion. The lettering script uses Pillow 12.1.1 with WebP support and the bundled Google Fonts Cormorant source. It creates transparent chapter masters, web derivatives and leather and paper textures. The title source is originals/imgEventTitleGoldArtwork.png. To replace a heading manually export a transparent WebP under public/assets/typography with the current basename. Keep the same aspect ratio or update sizes in Common.tsx. Update chapters in event.ts and the corresponding lettering source for changed words. Recheck the heading alt text, alignment, contrast and mobile crop. The full inventory records dimensions and source names.

## API integration

No endpoint is configured. Set NEXT_PUBLIC_API_BASE_URL in .env.local to a public service origin and rebuild. Never put a secret in a public variable. Nothing makes network requests to that origin automatically. Obtain approved paths, methods, CORS policy, schemas, registration mode, auth requirements, date zone, consent and error formats before wiring calls.

Use src/services/api.ts with a relative path, response parser and AbortSignal. Pass validated submission data only for an approved POST. Render loading before awaiting and handle the returned idle, ready or error state. Share or generate types under src/types once contracts exist. Validate responses at runtime. Apply validated remote dates by ID. Keep activeId developer-controlled and local content available during outages. Add staging tests before exposing submission controls.
