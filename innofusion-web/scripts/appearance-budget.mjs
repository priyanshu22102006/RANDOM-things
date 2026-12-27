// Offline measurements of existing raster sets. The decoded output here
// is raw RGBA, not the browser's live working set or a GPU memory reading.
import { statSync } from "node:fs";
import { performance } from "node:perf_hooks";
import sharp from "sharp";
for (const tier of ["hd", "portrait", "uhd", "8k"]) {
  let bytes = 0,
    rgba = 0;
  const start = performance.now();
  const base = "public/assets/hero/arrival/" + tier + "/";
  for (const file of ["183.jpg", "castle.webp", "moon.webp", "plate.webp"]) {
    bytes += statSync(base + file).size;
    const decoded = await sharp(base + file)
      .ensureAlpha()
      .raw()
      .toBuffer();
    rgba += decoded.byteLength;
  }
  console.log({
    tier,
    bytes,
    rgba,
    ms: Math.round(performance.now() - start),
    video: statSync(base + "rise.mp4").size,
  });
}
console.log(
  "Book pack bytes",
  statSync("public/assets/great-hall/book/scroll.bin").size,
);
