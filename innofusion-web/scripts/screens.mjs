// Run against a local production server. Never overwrite the historical captures.
import { chromium } from "@playwright/test";
import { mkdir } from "node:fs/promises";
import { join } from "node:path";

const site = process.env.SITE || "http://127.0.0.1:3000";
const out = join("docs/previews", "review-" + Date.now());
const browser = await chromium.launch({ channel: "chrome" });
try {
  for (const [width, height] of [
    [1440, 900],
    [390, 844],
    [320, 568],
    [768, 1024],
    [1024, 768],
    [1920, 1080],
    [844, 390],
  ]) {
    const page = await browser.newPage({ viewport: { width, height } });
    const folder = join(out, width + "x" + height);
    await mkdir(folder, { recursive: true });
    const shot = async (name) =>
      page.screenshot({ path: join(folder, name + ".jpg"), quality: 88 });
    page.on("pageerror", (e) => console.error(e.message));
    await page.goto(site, { waitUntil: "domcontentloaded" });
    if (await page.locator("#loader").isVisible()) await shot("loading");
    await page.waitForSelector("#home[data-settled]", { timeout: 22000 });
    await page.waitForTimeout(1200);
    await shot("castle");
    async function seek(selector, progress, name) {
      await page.locator(selector).evaluate((s, p) => {
        scrollTo({
          top: s.offsetTop + (s.offsetHeight - innerHeight) * p,
          behavior: "instant",
        });
      }, progress);
      await page.waitForTimeout(selector === "#tracks" ? 1600 : 900);
      await shot(name);
    }
    for (const [units, name] of [
      [95, "hero"],
      [143, "exit"],
      [199, "descent"],
      [255, "valley-25"],
      [275, "caption-50"],
      [295, "threshold-75"],
      [305, "interior"],
    ])
      await seek("#home", units / 315, name);
    for (const [units, name] of [
      [80, "closed"],
      [172, "opening"],
      [260, "first"],
      [375, "open"],
      [441, "second"],
      [556, "closing"],
      [675, "continuation"],
    ])
      await seek("#hall", units / 725, name);
    await seek("#tracks", 0.5, "tracks");
    await seek("#timeline", 0.5, "timeline");
    await seek("#prizes", 0.25, "chests");
    await page.locator(".treasure button").first().click();
    await page.waitForTimeout(1100);
    await shot("prize");
    for (const progress of [0, 0.19, 0.5, 0.84, 1])
      await seek("#grounds", progress, "map-" + progress);
    await seek("#faq", 0.5, "faq");
    await seek("footer", 1, "footer");
    if (width <= 1100) {
      await page.locator("header .menu").click();
      await page.waitForTimeout(350);
      await shot("menu");
    }
    console.log(
      folder,
      await page.evaluate(() => ({
        overflow: document.documentElement.scrollWidth - innerWidth,
      })),
    );
    await page.close();
  }
} finally {
  await browser.close();
}
