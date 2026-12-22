import { chromium } from "@playwright/test";
import { mkdir, writeFile, readFile } from "node:fs/promises";
import { spawn } from "node:child_process";
import { setTimeout as wait } from "node:timers/promises";
const label = process.argv[2] || "audit";
const dir = "../asset-work/" + label;
await mkdir(dir, { recursive: true });
const slots = JSON.parse(await readFile("src/rendering/frames.json", "utf8"));
const port = "3263",
  origin = "http://127.0.0.1:" + port;
const server = spawn(
  process.execPath,
  [
    "node_modules/next/dist/bin/next",
    label === "dev" ? "dev" : "start",
    "-H",
    "127.0.0.1",
    "-p",
    port,
  ],
  { stdio: "inherit" },
);
let browser;
try {
  for (let n = 0; n < 80; n++) {
    try {
      if ((await fetch(origin)).ok) break;
    } catch {}
    await wait(200);
  }
  browser = await chromium.launch({ channel: "chrome" });
  for (const [w, h, dpr] of [
    [1920, 1080, 1],
    [768, 1024, 1],
    [390, 844, 2],
  ]) {
    const page = await browser.newPage({
      viewport: { width: w, height: h },
      deviceScaleFactor: dpr,
    });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("response", (r) => {
      if (r.status() >= 400) errors.push(r.url());
    });
    await page.addInitScript(() => {
      const metrics = (window.heroAudit = {
        live: 0,
        peak: 0,
        decode: [],
        draw: [],
      });
      const decode = window.createImageBitmap,
        close = ImageBitmap.prototype.close,
        draw = CanvasRenderingContext2D.prototype.drawImage;
      window.createImageBitmap = async (...args) => {
        const t = performance.now(),
          im = await decode(...args);
        metrics.decode.push(performance.now() - t);
        metrics.peak = Math.max(metrics.peak, ++metrics.live);
        return im;
      };
      ImageBitmap.prototype.close = function () {
        metrics.live--;
        return close.call(this);
      };
      CanvasRenderingContext2D.prototype.drawImage = function (...args) {
        const t = performance.now();
        draw.apply(this, args);
        metrics.draw.push(performance.now() - t);
      };
      new MutationObserver(() => {
        if (document.querySelector("#home[data-loaded=true]") && !metrics.ready)
          metrics.ready = performance.now();
      }).observe(document, {
        subtree: true,
        attributes: true,
        attributeFilter: ["data-loaded"],
      });
    });
    await page.goto(origin, { waitUntil: "domcontentloaded" });
    await page.waitForSelector("#home[data-loaded=true]");
    await page.evaluate(() => document.fonts.ready);
    const data = { errors, positions: [] };
    const travel = await page.evaluate(
      () => document.querySelector("#home").offsetHeight - innerHeight,
    );
    for (const p of [0, 10, 25, 50, 60, 67, 69, 75, 90, 100]) {
      const y = Math.round((travel * p) / 100);
      await page.evaluate((y) => scrollTo({ top: y, behavior: "instant" }), y);
      const id = slots[Math.round(Math.min(1, y / (travel * 0.75)) * 182)];
      await page.waitForFunction(
        (id) => document.querySelector("canvas").dataset.frame === id,
        id,
        { timeout: 7000 },
      );
      await page.waitForTimeout(170);
      data.positions.push(
        await page.evaluate((p) => {
          const c = document.querySelector("canvas"),
            s = getComputedStyle(document.querySelector("#home"));
          return {
            p,
            y: scrollY,
            id: c.dataset.frame,
            css: [c.clientWidth, c.clientHeight],
            buffer: [c.width, c.height],
            intro: s.getPropertyValue("--intro"),
            details: s.getPropertyValue("--details"),
            blend: s.getPropertyValue("--blend"),
            castle: s.getPropertyValue("--castle"),
          };
        }, p),
      );
      await page.screenshot({ path: dir + "/" + w + "-" + p + ".png" });
    }
    await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
    await page.waitForTimeout(350);
    data.sweeps = await page.evaluate(async (travel) => {
      const results = [];
      for (const reverse of [false, true]) {
        const t = performance.now(),
          ids = new Set();
        let n = 0;
        await new Promise((resolve) => {
          function tick(now) {
            const f = Math.min(1, (now - t) / 3000);
            scrollTo({
              top: travel * 0.75 * (reverse ? 1 - f : f),
              behavior: "instant",
            });
            n++;
            ids.add(document.querySelector("canvas").dataset.frame);
            if (f < 1) requestAnimationFrame(tick);
            else resolve();
          }
          requestAnimationFrame(tick);
        });
        results.push([
          Math.round((n * 1000) / (performance.now() - t)),
          ids.size,
        ]);
        await new Promise((r) => setTimeout(r, 300));
      }
      return results;
    }, travel);
    Object.assign(data, await page.evaluate(() => window.heroAudit));
    await writeFile(dir + "/" + w + ".json", JSON.stringify(data, null, 2));
    console.log(
      w,
      data.positions[0],
      data.ready,
      data.sweeps,
      data.peak,
      data.live,
      errors,
    );
    await page.close();
  }
} finally {
  await browser?.close();
  server.kill();
}
