import fs from "node:fs/promises";
import sharp from "sharp";
const roots = ["public/assets", "originals", "src/app/icon.svg"];
const rows = [];
async function scan(path) {
  const st = await fs.stat(path);
  if (st.isDirectory()) {
    for (const f of (await fs.readdir(path)).sort()) await scan(path + "/" + f);
    return;
  }
  if (!st.size) throw Error("empty " + path);
  const ext = path.split(".").pop();
  let size = "—",
    alpha = "—";
  if (["jpg", "webp", "png", "svg"].includes(ext)) {
    const image = sharp(path);
    const { width, height, hasAlpha } = await image.metadata();
    const { channels } = await image.stats();
    size = width + " × " + height;
    alpha = hasAlpha && channels.at(-1).min < 255 ? "yes" : "no";
    if (
      (path.includes("/typography/") ||
        /\/(moon|castle|roller|map|quill|spellbook)\.webp/.test(path)) &&
      alpha !== "yes"
    )
      throw Error("opaque " + path);
  }
  let origin = "Figma • individual export",
    state = "Design source";
  if (path.startsWith("public/")) {
    origin = "Figma • Sharp WebP or exported SVG";
    state = "In use";
    if (path.includes("/hero/"))
      origin =
        "User JPEG • " +
        (path.match(/(moon|plate|castle)/)
          ? "frame 183, scripted matte and fill"
          : path.includes("small/")
            ? "focal crop and WebP"
            : "byte copy");
    if (/\/typography\/(?!innofusion)|leather|paper/.test(path))
      origin = "Original • Pillow render";
    if (path.includes("branding")) {
      origin = "Original • SVG reservation";
      state = "Temporary";
    }
    if (path.endsWith("map.webp")) state = "Illustrative, verify campus";
    if (path.includes("/hall.webp")) origin = "Image generation • Sharp WebP";
    if (path.endsWith("library.webp")) state = "Reference only";
  }
  if (path.endsWith("hall.png")) origin = "Image generation • empty Hall";
  if (path.endsWith("-master.png"))
    origin = "Original • Cormorant Garamond rendering";
  if (/woff2|ttf|license.txt/.test(path))
    origin = "Google Fonts / Fontsource • OFL";
  if (path.endsWith("icon.svg")) {
    origin = "Original • decorative sparkle";
    state = "Temporary";
  }
  rows.push([path, origin, size, ext, alpha, st.size, state].join(" | "));
}
for (const root of roots) await scan(root);
await fs.writeFile(
  "docs/ASSET_MANIFEST.md",
  `# InnoFusion asset inventory

Relative to the application directory. Original frame files remain in ../Assets. For the logical slot to physical filename mapping see src/rendering/frames.json. Sharp decoded the rasters and SVGs and checked actual alpha values. Source art and lettering masters in originals are kept out of the public build. Masters derived from the event title are limited by its native 866 × 288 Figma export.

The [Figma source](https://www.figma.com/design/D5l4l9YT5jMltOQ9QreaPs/InnoFusion-4.0?node-id=0-1) supplies title 6:187, track studies 15:342, watch, hourglass and trophy 16:931, paired chest poses 23:1368 and 23:1373, scroll art 35:1566, spellbook 38:1642, social marks, quill and night skyline 38:1648. Map, building, compass and fold are one illustration. Scripts/assets.mjs maps export names to web files. Confirm source permissions before public use, including the four-point marking on supplied footage. The Hall background is an original tool-generated gothic interior. Font licenses are included next to the web fonts. No official logo is generated. Social marks belong to their owners.

Inline assets include the original bat rig in Hero.tsx (SVG 200 × 90), pin and route in Chapters.tsx (SVG 100 × 48), CSS book geometry, dust, lighting and transitions. They ship inside markup/styles and have no standalone file size. Use node scripts/inventory.mjs to regenerate this list.

Path | Source and method | Pixels | Format | Transparent pixels | Bytes | Status
---|---|---|---|---|---:|---
` +
    rows.join("\n") +
    "\n",
);
console.log(rows.length, "inventory entries");
