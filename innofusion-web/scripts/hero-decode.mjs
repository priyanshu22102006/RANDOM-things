import { chromium } from "@playwright/test";
import { readFile, readdir } from "node:fs/promises";
const root = "../asset-work/hero-trials/";
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage();
  const groups = await readdir(root);
  for (const file of [
    "old.jpg",
    "A.png",
    "B.png",
    "lossless.webp",
    "q92.webp",
    "q95.webp",
    "q100.webp",
    "q88.jpg",
    "q95.jpg",
  ]) {
    const inputs = await Promise.all(
      groups.map((g) => readFile(root + g + "/" + file, "base64")),
    );
    const results = await page.evaluate(async (inputs) => {
      const blobs = inputs.map(
        (data) => new Blob([Uint8Array.fromBase64(data)]),
      );
      const times = [];
      for (let i = 0; i < 4; i++)
        for (const blob of blobs) {
          const t = performance.now();
          const im = await createImageBitmap(blob);
          if (i) times.push(performance.now() - t);
          im.close();
        }
      return times.sort((a, b) => a - b);
    }, inputs);
    console.log(file, results[Math.floor(results.length / 2)], results.at(-1));
  }
} finally {
  await browser.close();
}
