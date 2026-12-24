import { test, expect, type Page } from "@playwright/test";
import { heroLength, hallLength } from "../src/animation/journey";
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
  [360, 740],
  [430, 932],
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
    const hero = (units: number) => scene(page, "#home", units / heroLength);
    const hall = (units: number) => scene(page, "#hall", units / hallLength);
    const reveal = (p: number) => hero(p * 330);
    const title = page.locator("#home h1");
    const top = () => title.evaluate((el) => el.getBoundingClientRect().top);
    const initialTop = await top();
    await expect(title).toHaveCSS("filter", "blur(12px)");
    await reveal(0.349);
    await expect(page.locator("header")).toBeHidden();
    await expect(page.locator("h1")).toBeHidden();
    await reveal(0.55);
    expect(await alpha("header")).toBeCloseTo(0.5, 2);
    expect(await alpha("h1")).toBeCloseTo(0.5, 2);
    expect(await top()).toBe(initialTop);
    // Seek coordinates round to a physical CSS pixel.
    const blur = await title.evaluate((node) =>
      parseFloat(getComputedStyle(node).filter.slice(5)),
    );
    expect(Math.abs(blur - 6)).toBeLessThan(0.02);
    await expect(page.locator("#home p")).toBeHidden();
    if (width === 1440)
      await page.screenshot({ path: info.outputPath("middle.jpg") });
    await reveal(0.749);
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
    await hero(331);
    expect(await top()).toBe(initialTop);
    await expect(title).toHaveCSS("filter", "blur(0px)");
    expect(await alpha("#home p >> ..")).toBeCloseTo(1, 2);
    await expect(canvas).toHaveAttribute("data-frame", "183");
    await expect(page.locator("[data-composite]")).toHaveCSS("opacity", "1");
    await page.screenshot({ path: info.outputPath("hero.jpg") });
    const held = await page.screenshot({
      path: info.outputPath("hold-start.png"),
    });
    await hero(385);
    expect(
      (
        await page.screenshot({ path: info.outputPath("hold-middle.png") })
      ).equals(held),
    ).toBe(true);
    await hero(439);
    expect(
      (await page.screenshot({ path: info.outputPath("hold-end.png") })).equals(
        held,
      ),
    ).toBe(true);
    await hero(365);
    const register = page.locator("#home button.gold");
    await register.click();
    await expect(page.locator("#registration")).toBeVisible();
    await page.keyboard.press("Escape");
    await page.locator("#home a[href='#about']").click({ trial: true });
    await reveal(0.5);
    await expect(canvas).toHaveAttribute("data-frame", "092");
    await scene(page, "#home", 0);
    await expect(canvas).toHaveAttribute("data-frame", "001");
    await hero(439);
    await expect(page.locator("header")).toHaveCSS("opacity", "1");
    const frames = page.locator(".bookFrames");
    const paragraph = page.locator(".hall article > p");
    const navRegister = page.locator("header .gold");
    await expect(navRegister).toBeHidden();
    await hero(510);
    await expect(title).toBeHidden();
    await expect(register).toBeHidden();
    await expect(page.locator(".hall")).toBeHidden();
    await hero(670);
    await expect(page.locator('[data-caption="beyond"]')).toHaveCSS(
      "opacity",
      "1",
    );
    await expect(page.locator(".hall")).toBeHidden();
    await expect(navRegister).toBeHidden();
    await expect(register).toBeHidden();
    await page.screenshot({ path: info.outputPath("valley.jpg") });
    await hero(744);
    await expect(page.locator("[data-composite]")).toBeHidden();
    await expect(page.locator(".hall")).toBeHidden();
    await hall(80);
    await expect(register).toBeHidden();
    if (width > 1100) await expect(navRegister).toBeVisible();
    await expect(page.locator(".chapterIntro")).toHaveCSS("opacity", "1");
    await page.screenshot({ path: info.outputPath("chapter.jpg") });
    await expect(frames).toHaveAttribute("data-frame", "0");
    await expect(page.locator(".hall .heading")).toHaveCSS("opacity", "0");
    await hall(260);
    await expect(paragraph.first()).toHaveCSS("opacity", "1");
    await expect(paragraph.last()).toHaveCSS("opacity", "0");
    await hall(441);
    await expect(frames).toHaveAttribute("data-frame", "174");
    await expect(page.locator(".hall .heading")).toHaveCSS("opacity", "1");
    for (const p of await paragraph.all()) {
      await expect(p).toHaveCSS("opacity", "1");
      await expect(p).toBeInViewport({ ratio: 0.99 });
    }
    await page.screenshot({ path: info.outputPath("hall.jpg") });
    const y = await paragraph
      .last()
      .evaluate((node) => node.getBoundingClientRect().top);
    await hall(501);
    expect(await alpha(".hall article > p:first-of-type")).toBeCloseTo(0.46, 1);
    await expect(paragraph.last()).toHaveCSS("opacity", "1");
    await hall(544);
    await expect(frames).toHaveAttribute("data-frame", "209");
    await expect(paragraph.first()).toHaveCSS("opacity", "0");
    await expect(paragraph.last()).toHaveCSS("opacity", "1");
    expect(
      await paragraph
        .last()
        .evaluate((node) => node.getBoundingClientRect().top),
    ).toBe(y);
    await hall(611);
    await expect(frames).toHaveAttribute("data-frame", "239");
    for (const p of await paragraph.all())
      await expect(p).toHaveCSS("opacity", "0");
    await expect(page.locator(".hall .heading")).toHaveCSS("opacity", "0");
    await hall(670);
    await expect(page.locator(".hall")).toBeHidden();
    await expect(page.locator(".nextChapter")).toHaveCSS("opacity", "1");
    await expect(page.locator("#tracks")).not.toBeInViewport();
    await page.screenshot({ path: info.outputPath("next.jpg") });
    await hall(375);
    await expect(frames).toHaveAttribute("data-frame", "145");
    await hall(55);
    await expect(frames).toHaveAttribute("data-frame", "0");
    await hero(680);
    await expect(navRegister).toBeHidden();
    await expect(register).toBeHidden();
    await hero(400);
    await expect(navRegister).toBeHidden();
    await expect(register).toBeVisible();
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
  await expect(page.locator(".hall article > p").last()).toHaveCSS(
    "opacity",
    "1",
  );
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
  await expect(page.locator(".bookSpace > img")).toBeVisible();
  await expect(page.locator(".bookFrames")).toBeEmpty();
  await expect(page.locator(".hall article > p").last()).toHaveCSS(
    "opacity",
    "1",
  );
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
  await scene(page, "#home", 650 / heroLength);
  const start = await page.evaluate(() => scrollY);
  const touch = await page.context().newCDPSession(page);
  await touch.send("Input.dispatchTouchEvent", {
    type: "touchStart",
    touchPoints: [{ x: 190, y: 600 }],
  });
  for (let y = 595; y >= 485; y -= 5) {
    await touch.send("Input.dispatchTouchEvent", {
      type: "touchMove",
      touchPoints: [{ x: 190, y }],
    });
    await page.waitForTimeout(18);
  }
  await touch.send("Input.dispatchTouchEvent", {
    type: "touchEnd",
    touchPoints: [],
  });
  await touch.detach();
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(start);
  await expect(page.locator('[data-caption="beyond"]')).toBeVisible();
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

test("Great Hall direct link, refresh and rapid reverse seek", async ({
  page,
}) => {
  await page.goto("/#about");
  await expect(page.locator("#home")).toHaveAttribute("data-loaded", "true");
  const frames = page.locator(".bookFrames");
  await expect(page.locator(".hall article > p").last()).toHaveCSS(
    "opacity",
    "1",
  );
  await expect(frames).toHaveAttribute("data-frame", "174");
  await page.reload();
  await expect(page.locator("#home")).toHaveAttribute("data-loaded", "true");
  await expect(frames).toHaveAttribute("data-frame", "174");
  await page.evaluate(async () => {
    const section = document.querySelector<HTMLElement>("#hall")!;
    for (const p of [0.18, 0.92, 0.27, 0.97, 375 / 725]) {
      scrollTo({
        top: section.offsetTop + p * (section.offsetHeight - innerHeight),
        behavior: "instant",
      });
      await new Promise(requestAnimationFrame);
    }
  });
  await expect(frames).toHaveAttribute("data-frame", "145");
  await scene(page, "#tracks", 0.3);
  await scene(page, "#hall", 441 / hallLength);
  await expect(frames).toHaveAttribute("data-frame", "174");
  await page.locator(".hall .button").click();
  await expect(page.locator("#tracks")).toBeInViewport();
});

test("missing Hall frames keep the static spread and both paragraphs", async ({
  page,
}) => {
  await page.route("**/great-hall/book/frames/**", (route) => route.abort());
  await enter(page);
  await scene(page, "#hall", 0.3);
  await expect(page.locator("#hall")).toHaveAttribute("data-book-static", "");
  await expect(page.locator(".bookSpace > img")).toBeVisible();
  for (const p of await page.locator(".hall article > p").all())
    await expect(p).toHaveCSS("opacity", "1");
});

test("scrolling through the valley keeps one registration owner", async ({
  page,
}, info) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await enter(page);
  await scene(page, "#home", 400 / heroLength);
  const violations = await page.evaluate(async () => {
    const home = document.querySelector<HTMLElement>("#home")!;
    const hall = document.querySelector<HTMLElement>("#hall")!;
    const failures = new Set<string>();
    const seen = (selector: string) =>
      getComputedStyle(document.querySelector(selector)!).visibility ===
      "visible";
    const start = scrollY;
    const end = hall.offsetTop + (hall.offsetHeight - innerHeight) * 0.13;
    for (let i = 0; i <= 180; i++) {
      const p = i <= 150 ? i / 150 : (180 - i) / 30;
      scrollTo({ top: start + (end - start) * p, behavior: "instant" });
      await new Promise(requestAnimationFrame);
      if (seen("#home .gold") && seen("header .gold"))
        failures.add("duplicate registration");
      if (seen(".hall") && seen("#home canvas"))
        failures.add("overlapping scenes");
      if (seen(".hall") && seen("#home h1")) failures.add("title over book");
      if (
        home.hasAttribute("data-beyond") &&
        (seen("header .gold") || seen("#home .gold"))
      )
        failures.add("registration over caption");
    }
    return [...failures];
  });
  expect(violations).toEqual([]);
  await scene(page, "#home", 533 / heroLength);
  await page.screenshot({ path: info.outputPath("descent.jpg") });
  await scene(page, "#home", 562 / heroLength);
  await page.screenshot({ path: info.outputPath("valley-blend.jpg") });
  await scene(page, "#home", 680 / heroLength);
  const before = await page.evaluate(() => scrollY);
  for (let n = 0; n < 12; n++) await page.mouse.wheel(0, 5);
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(before);
  await expect(page.locator('[data-caption="beyond"]')).toHaveCSS(
    "opacity",
    "1",
  );
  await scene(page, "#hall", 80 / hallLength);
  await page.locator("header .gold").click();
  await expect(page.locator("#registration")).toBeVisible();
  await page.keyboard.press("Escape");
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(page.locator("header")).toBeVisible();
  await scene(page, "#home", 562 / heroLength);
  await page.screenshot({ path: info.outputPath("mobile-descent.jpg") });
});
