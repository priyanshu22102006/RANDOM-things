import { test, expect, type Page } from "@playwright/test";
async function scene(page: Page, id: string, p: number) {
  await page.evaluate(
    ({ id, p }) => {
      const s = document.querySelector<HTMLElement>(id)!;
      scrollTo({
        top: s.offsetTop + (s.offsetHeight - innerHeight) * p,
        behavior: "instant",
      });
    },
    { id, p },
  );
  await page.waitForTimeout(160);
}
const enter = async (page: Page) => {
  await page.goto("/");
  await expect(page.locator("#home")).toHaveAttribute("data-loaded", "true", {
    timeout: 8000,
  });
  await expect(page.locator("#loader")).toBeHidden();
};
for (const [width, height] of [
  [320, 568],
  [390, 844],
  [768, 1024],
  [1024, 900],
  [1440, 900],
  [1920, 1080],
]) {
  test("responsive " + width, async ({ page }, info) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("response", (r) => {
      if (r.status() >= 400) errors.push(r.url());
    });
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    await page.setViewportSize({ width, height });
    await enter(page);
    const canvas = page.locator("canvas");
    await expect(canvas).toHaveAttribute("data-frame", "001");
    // At DPR 1 the browser should never have to enlarge the buffer to fill the stage.
    expect(
      await canvas.evaluate(
        (el: HTMLCanvasElement) =>
          el.width >= el.clientWidth && el.height >= el.clientHeight,
      ),
    ).toBe(true);
    await expect(page.locator("h1 img")).toBeHidden();
    await expect(page.locator("header")).toBeHidden();
    await expect(page.locator("a[href='#discovery']")).toBeVisible();
    await expect(page.locator("#loader span")).toHaveText("100%");
    expect(await page.evaluate(() => document.body.scrollWidth)).toBe(width);
    const alpha = async (selector: string) =>
      page
        .locator(selector)
        .evaluate((el) => Number(getComputedStyle(el).opacity));
    const reveal = (p: number) => scene(page, "#home", p * 0.75);
    const title = page.locator("#home h1");
    const top = () => title.evaluate((el) => el.getBoundingClientRect().top);
    const initialTop = await top();
    await expect(title).toHaveCSS("filter", "blur(12px)");
    await reveal(0.35);
    await expect(page.locator("header")).toBeHidden();
    await expect(page.locator("h1")).toBeHidden();
    await reveal(0.55);
    expect(await alpha("header")).toBeCloseTo(0.5, 2);
    expect(await alpha("h1")).toBeCloseTo(0.5, 2);
    expect(await top()).toBe(initialTop);
    await expect(title).toHaveCSS("filter", "blur(6px)");
    await expect(page.locator("#home p")).toBeHidden();
    if (width === 1440)
      await page.screenshot({ path: info.outputPath("middle.jpg") });
    await reveal(0.75);
    expect(await alpha("h1")).toBeCloseTo(1, 2);
    await expect(page.locator("#home p")).toBeHidden();
    await reveal(0.875);
    expect(await alpha("#home p >> ..")).toBeCloseTo(0.5, 2);
    await reveal(0.91);
    const castle = page.locator("[data-layer=castle]");
    const moon = page.locator("[data-layer=moon]");
    expect(await alpha("[data-composite]")).toBeCloseTo(0.5, 1);
    await expect(castle).toHaveCSS("opacity", "1");
    await expect(moon).toHaveCSS("opacity", "1");
    await expect(castle).toHaveCSS("z-index", "5");
    await expect(moon).toHaveCSS("z-index", "2");
    if (width === 1440)
      await page.screenshot({ path: info.outputPath("handoff.jpg") });
    await reveal(1);
    expect(await top()).toBe(initialTop);
    await expect(title).toHaveCSS("filter", "blur(0px)");
    expect(await alpha("#home p >> ..")).toBeCloseTo(1, 2);
    await expect(canvas).toHaveAttribute("data-frame", "183");
    await expect(page.locator("[data-composite]")).toHaveCSS("opacity", "1");
    await page.screenshot({ path: info.outputPath("hero.jpg") });
    const held = await page.screenshot({
      path: info.outputPath("hold-start.png"),
    });
    await scene(page, "#home", 0.875);
    expect(
      (
        await page.screenshot({ path: info.outputPath("hold-middle.png") })
      ).equals(held),
    ).toBe(true);
    await scene(page, "#home", 1);
    expect(
      (await page.screenshot({ path: info.outputPath("hold-end.png") })).equals(
        held,
      ),
    ).toBe(true);
    await scene(page, "#home", 0.8);
    const register = page.locator("#home button.gold");
    await register.click();
    await expect(page.locator("#registration")).toBeVisible();
    await page.keyboard.press("Escape");
    await page.locator("#home a[href='#about']").click({ trial: true });
    await reveal(0.5);
    await expect(canvas).toHaveAttribute("data-frame", "092");
    await scene(page, "#home", 0);
    await expect(canvas).toHaveAttribute("data-frame", "001");
    await scene(page, "#home", 1);
    await expect(page.locator("header")).toHaveCSS("opacity", "1");
    await scene(page, "#hall", 0.82);
    await expect(page.locator(".hall article")).toHaveCSS("opacity", "1");
    await expect(page.locator("#hall")).toHaveCSS("--turn0", "-179deg");
    await page.screenshot({ path: info.outputPath("hall.jpg") });
    await scene(page, "#hall", 0.1);
    await expect(page.locator("#hall")).toHaveCSS("--turn0", "0deg");
    await scene(page, "#timeline", 0.15);
    await page.screenshot({ path: info.outputPath("timeline.jpg") });
    await scene(page, "#grounds", 0.5);
    await expect(page.locator("#grounds")).toHaveAttribute("data-open", "true");
    await page.screenshot({ path: info.outputPath("map.jpg") });
    await scene(page, "#grounds", 1);
    await expect(page.locator("#grounds")).toHaveAttribute(
      "data-open",
      "false",
    );
    await scene(page, "#grounds", 0.52);
    await expect(page.locator("#grounds")).toHaveAttribute("data-open", "true");
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
    expect(errors).toEqual([]);
  });
}
test("keyboard, dialog, menu and orientation", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await enter(page);
  await page.locator("a[href='#discovery']").click();
  await expect(page.locator("h1")).toBeVisible();
  const menu = page.locator("header .menu");
  await menu.click();
  await expect(page.locator("#menu")).toBeVisible();
  expect(
    await page
      .locator("#menu")
      .evaluate((el) => getComputedStyle(el, "::backdrop").backdropFilter),
  ).toContain("blur");
  await expect(page.locator("html")).toHaveCSS("overflow", "hidden");
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await menu.click();
  await page.locator('#menu a[href="#about"]').click();
  await expect(page.locator("#menu")).toBeHidden();
  await expect(page.locator(".hall article")).toHaveCSS("opacity", "1");
  await page.setViewportSize({ width: 844, height: 390 });
  await scene(page, "#home", 1);
  await expect(page.locator("canvas")).toHaveAttribute("data-frame", "183");
  await scene(page, "#tracks", 0);
  await page.locator(".explore").first().click();
  await expect(page.getByRole("dialog", { name: "AI & ML" })).toBeVisible();
  await page.keyboard.press("Escape");
  await scene(page, "#prizes", 0);
  const chest = page.locator(".treasure button").first();
  await chest.focus();
  await chest.press("Enter");
  await expect(chest).toHaveAttribute("aria-expanded", "true");
  await chest.press("Space");
  await expect(chest).toHaveAttribute("aria-expanded", "false");
  await scene(page, "#faq", 0);
  const q = page.locator(".question button").first();
  await q.press("Enter");
  await expect(q).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator(".journey li")).toHaveCount(5);
  await expect(page.locator(".guide i")).toHaveCSS("height", "0px");
});
test("static reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await enter(page);
  await expect(page.locator(".pin").first()).toHaveCSS("position", "relative");
  await expect(page.locator(".paper")).toHaveCSS("clip-path", "none");
  await expect(page.locator("[data-composite]")).toHaveCSS("opacity", "1");
});
test("failed sequence and recovery", async ({ page }) => {
  let blocked = 0;
  await page.route(/\/hero\/(?:frames-v2\/)?\d{3}\.(?:jpg|webp)$/, (route) => {
    blocked++;
    return route.abort();
  });
  await enter(page);
  expect(blocked).toBeGreaterThan(0);
  await expect(page.locator("html")).not.toHaveCSS("overflow", "hidden");
  await scene(page, "#home", 1);
  await expect(page.locator("[data-composite]")).toHaveCSS("opacity", "1");
});
test("mobile touch", async ({ browser }) => {
  const page = await browser.newPage({
    hasTouch: true,
    viewport: { width: 390, height: 844 },
  });
  await enter(page);
  await scene(page, "#prizes", 0);
  const chest = page.locator(".treasure button").first();
  await chest.tap();
  await expect(chest).toHaveAttribute("aria-expanded", "true");
  await page.close();
});

test("critical asset gates the parting and locks scroll until completion", async ({
  page,
}, info) => {
  let resume!: () => void;
  const gate = new Promise<void>((resolve) => {
    resume = resolve;
  });
  await page.route("**/innofusion.webp", async (route) => {
    await gate;
    await route.continue();
  });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const loader = page.locator("#loader");
  await expect(loader.locator("span")).toHaveText("90%");
  await expect(loader).toHaveCSS("background-color", "rgb(0, 0, 0)");
  await page.screenshot({ path: info.outputPath("loading.jpg") });
  resume();
  await expect(loader).toHaveAttribute("data-exiting", "true");
  await page.waitForTimeout(400);
  await expect(page.locator("body")).toHaveCSS("overflow", "hidden");
  await expect(page.locator("html")).toHaveCSS("overflow", "hidden");
  await expect(loader).toBeVisible();
  await expect(loader).toBeHidden();
  await expect(page.locator("html")).not.toHaveCSS("overflow", "hidden");
  await page.screenshot({ path: info.outputPath("landing.jpg") });
  await scene(page, "#home", 0.02);
  await expect(page.locator("header")).toBeHidden();
  await scene(page, "#home", 0);
  await expect(page.locator("header")).toBeHidden();
  await expect(page.locator("h1")).toBeHidden();
});
