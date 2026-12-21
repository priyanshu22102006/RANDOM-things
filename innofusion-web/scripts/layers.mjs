// Trace of the valley skyline at half resolution. Dark towers use a luminance key.
import sharp from "sharp";
const folder = "public/assets/hero/";
const source = await sharp(folder + "183.jpg")
  .ensureAlpha()
  .raw()
  .toBuffer();
const raw = { width: 1920, height: 1080, channels: 4 };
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
  [355, 234],
  [367, 228],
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
  [658, 193],
  [657, 241],
];
function line(points, x) {
  const i = points.findIndex((p) => p[0] > x);
  if (i < 1) return 600;
  const [a, b] = points[i - 1],
    [c, d] = points[i];
  return b + ((x - a) * (d - b)) / (c - a);
}
const clamp = (v) => Math.max(0, Math.min(1, v));
for (let j = 0; j < 1920; j++) {
  const x = j / 2,
    base = line(ridge, x),
    top = line(towers, x);
  for (let k = 0; k < 1080; k++) {
    const y = k / 2,
      o = (k * 1920 + j) * 4,
      dist = Math.hypot(x - 526, y - 150);
    const tower = y >= top - 12 && x > 356 && x < 657;
    const alpha = Math.max(
      clamp((y - base + 10) / 18),
      tower
        ? Math.max(clamp((Math.min(125, 59 + Math.max(0, y - 44) * 1.22) - source[o]) / 22), clamp((y - 195) / 32))
        : 0,
    );
    matte[o + 3] = 255 * alpha;
    const m = clamp((103 - dist) / 3);
    moon[o + 3] = 255 * m;
    // Fill hidden pixels from the unobstructed lunar surface.
    const sample =
      (Math.floor(111 + (y - 150) * 0.25) * 2 * 1920 +
        Math.floor(530 + (x - 526) * 0.28) * 2) *
      4;
    const bgmix = Math.max(
      clamp((123 - dist) / 23),
      clamp((y - base - 1) / 18),
      clamp((y - top + 37) / 35) *
        clamp((x - 345) / 15) *
        clamp((673 - x) / 15),
    );
    for (let c = 0; c < 3; c++) {
      const plate =
        [139, 112, 174][c] +
        Math.max(0, 1 - dist / 190) * 52 -
        Math.max(0, 112 - y) * 0.96;
      sky[o + c] =
        source[o + c] * (1 - bgmix) +
        (x < 345 || x > 673
          ? source[(Math.max(0, Math.floor(base * 2 - 23)) * 1920 + j) * 4 + c]
          : plate) *
          bgmix;
      if (m && (alpha || source[o] < 213)) moon[o + c] = source[sample + c];
    }
  }
}
for (const [name, b] of Object.entries({ castle: matte, moon, plate: sky })) {
  await sharp(b, { raw })
    .webp({ quality: 93 })
    .toFile(folder + name + ".webp");
  await sharp(b, { raw })
    .extract({ left: 408, top: 0, width: 1216, height: 1080 })
    .resize(912)
    .webp({ quality: 93 })
    .toFile(folder + "small/" + name + ".webp");
}
