import { chromium } from "@playwright/test";
const browser = await chromium.launch({ channel: "chrome" });
for (const width of [1440, 390, 320, 768, 1024, 1920]) {
  const height = {
    1440: 900,
    390: 844,
    320: 568,
    768: 1024,
    1024: 900,
    1920: 1080,
  }[width];
  const page = await browser.newPage({ viewport: { width, height } });
  page.on("pageerror", (e) => console.log(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") console.log(m.text().slice(0, 100));
  });
  await page.goto(process.env.SITE || "http://127.0.0.1:3210");
  await page.waitForSelector("[data-loaded=true]", { timeout: 9000 });
  await page.waitForTimeout(1100);
  const state = () =>
    page.evaluate(() => [
      document.body.scrollWidth,
      document.querySelector("canvas").dataset.frame,
      performance
        .getEntriesByType("resource")
        .reduce((n, e) => n + e.transferSize, 0),
    ]);
  console.log(width, await state());
  const shot = async (label) =>
    page.screenshot({
      path: "/tmp/inno" + width + label + ".jpg",
      quality: 84,
    });
  await shot("start");
  for (const [id, p] of [
    ["home", 0.76],
    ["hall", 0.83],
    ["tracks", 0],
    ["timeline", 0],
    ["prizes", 0],
    ["grounds", 0.5],
    ["faq", 0],
    ["archives", 0],
  ]) {
    if (width > 390 && width !== 1440 && id !== "home") continue;
    await page.evaluate(
      ([id, p]) => {
        let a = document.querySelector(id === "archives" ? "footer" : "#" + id);
        scrollTo({
          top: a.offsetTop + (a.offsetHeight - innerHeight) * p,
          behavior: "instant",
        });
      },
      [id, p],
    );
    await page.waitForTimeout(
      id === "tracks" || id === "prizes" || id === "faq" ? 1150 : 430,
    );
    await shot(id);
  }
  console.log(width, await state());
  await page.close();
}
await browser.close();
