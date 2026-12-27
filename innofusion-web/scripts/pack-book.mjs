// Keep the original encoded WebP frames together for one loader request.
// Each RIFF record already contains its byte length in its second word.
import { readFileSync, writeFileSync } from "node:fs";
const dir = "public/assets/great-hall/book/";
const { frames } = JSON.parse(readFileSync(dir + "frame-manifest.json"));
const pack = frames.map(({ index, file }, i) => {
  const bytes = readFileSync(dir + file);
  if (index !== i || bytes.readUInt32LE(4) + 8 !== bytes.length)
    throw Error("Invalid frame " + file);
  return bytes;
});
writeFileSync(dir + "scroll.bin", Buffer.concat(pack));
