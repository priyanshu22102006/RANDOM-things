// Trace of the valley skyline at half resolution. Dark towers use a luminance key.
import sharp from "sharp";
// Use the last frame of the cleaned 8K film for every parallax plane.
const folder = process.argv[2] ?? "public/assets/hero/landscape/";
const width = 7680,
  height = 4320,
  unit = width / 960;
const source = await sharp(folder + "8k/183.jpg")
  .ensureAlpha()
  .raw()
  .toBuffer();
const raw = { width, height, channels: 4 };
if (process.argv[2]) {
  for (const [size, pixels] of [
    ["hd", 1920],
    ["uhd", 3840],
    ["portrait", 1520],
  ]) {
    const still = sharp(source, { raw });
    if (size === "portrait")
      still.extract({ left: 1632, top: 0, width: 4864, height: 4320 });
    await still
      .resize(pixels)
      .jpeg({ quality: 96, chromaSubsampling: "4:4:4" })
      .toFile(folder + size + "/183.jpg");
  }
}
const matte = Buffer.from(source),
  moon = Buffer.from(source),
  sky = Buffer.from(source);
const ridge = [
  [0, 99],
  [25, 100],
  [66, 135],
  [94, 158],
  [120, 184],
  [160, 214],
  [190, 248],
  [220, 290],
  [270, 355],
  [319, 307],
  [345, 302],
  [365, 244],
  [358, 233],
  [415, 228],
  [510, 224],
  [630, 229],
  [700, 242],
  [729, 276],
  [760, 245],
  [790, 224],
  [817, 222],
  [840, 208],
  [900, 141],
  [960, 104],
];
const towers = [
  [349, 230],
  [363, 198],
  [368, 186],
  [381, 151],
  [397, 190],
  [410, 124],
  [421, 169],
  [436, 166],
  [438, 76],
  [451, 78],
  [460, 50],
  [483, 147],
  [505, 170],
  [517, 143],
  [531, 195],
  [546, 159],
  [560, 202],
  [571, 169],
  [579, 190],
  [594, 108],
  [605, 127],
  [617, 192],
  [628, 170],
  [635, 184],
  [646, 137],
  [658, 173],
  [667, 234],
];
function line(points, x) {
  const i = points.findIndex((p) => p[0] > x);
  if (i < 1) return 600;
  const [a, b] = points[i - 1],
    [c, d] = points[i];
  return b + ((x - a) * (d - b)) / (c - a);
}
const clamp = (v) => Math.max(0, Math.min(1, v));
for (let j = 0; j < width; j++) {
  const x = j / unit,
    base = line(ridge, x),
    top = line(towers, x);
  // Feather the sky fill across each spire instead of tracing a vertical
  // stripe into the sky above it.
  let feather = top;
  for (let n = -20; n <= 20; n++)
    feather = Math.min(feather, line(towers, x + n) + (n * n) / 10);
  for (let k = 0; k < height; k++) {
    const y = k / unit,
      o = (k * width + j) * 4,
      dist = Math.hypot(x - 525.5, y - 147);
    const tower =
      clamp((y - top + 21) / 12) * clamp((x - 350) / 7) * clamp((665 - x) / 7);
    const skyKey = Math.min(
      x > 612 ? 109 : 135,
      59 + Math.max(0, y - 44) * 1.22,
    );
    const key = skyKey + (210 - skyKey) * clamp((102 - dist) / 5);
    const alpha = Math.max(
      clamp((y - base + 10) / 18),
      tower * Math.max(clamp((key - source[o]) / 22), clamp((y - 195) / 32)),
    );
    matte[o + 3] = 255 * alpha;
    const m = clamp((101 - dist) / 1.5);
    moon[o + 3] = 255 * m;
    // Fill hidden pixels from the unobstructed lunar surface.
    const sample =
      (Math.floor((111 + (y - 150) * 0.25) * unit) * width +
        Math.floor((530 + (x - 526) * 0.28) * unit)) *
      4;
    const bgmix = Math.max(
      clamp((123 - dist) / 23),
      clamp((y - base - 1) / 18),
      clamp((y - feather + 42) / 40) *
        clamp((x - 345) / 15) *
        clamp((673 - x) / 15),
    );
    const underCastle = clamp((x - 332) / 35) * clamp((688 - x) / 30);
    for (let c = 0; c < 3; c++) {
      const plate =
        [139, 112, 174][c] +
        Math.max(0, 1 - dist / 190) * 52 -
        Math.max(0, 112 - y) * 0.96;
      const ridgeColor =
        source[
          (Math.max(0, Math.floor((base - 11.5) * unit)) * width + j) * 4 + c
        ];
      sky[o + c] =
        source[o + c] * (1 - bgmix) +
        (ridgeColor * (1 - underCastle) + plate * underCastle) * bgmix;
      // Only replace occlusions. Feather out antialiased edges where the
      // moon slides behind the towers so no second silhouette follows it.
      if (m) {
        const fill = Math.max(alpha, clamp((215 - source[o]) / 12));
        moon[o + c] = source[o + c] * (1 - fill) + source[sample + c] * fill;
      }
    }
  }
}
for (const [name, b] of Object.entries({ castle: matte, moon, plate: sky })) {
  for (const [size, pixels] of [
    ["hd", 1920],
    ["uhd", 3840],
    ["8k", 7680],
    ["portrait", 1520],
  ]) {
    const layer = sharp(b, { raw });
    if (size === "portrait")
      layer.extract({ left: 1632, top: 0, width: 4864, height: 4320 });
    await layer
      .resize(pixels)
      .webp({ quality: 96, effort: 3, smartSubsample: true })
      .toFile(folder + size + "/" + name + ".webp");
  }
}
