import { test, expect, type Page } from "@playwright/test";
import inventory from "./event-copy.json";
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
  const skip = page.locator("[data-skip-intro]");
  await page
    .locator('#home[data-loaded="true"], #home[data-entering]')
    .first()
    .waitFor({ state: "attached", timeout: 12000 });
  if (await skip.isVisible()) await skip.click();
  await expect(page.locator("#home")).toHaveAttribute("data-loaded", "true", {
    timeout: 8000,
  });
  await expect(page.locator("#loader")).toBeHidden();
  await expect(page.locator("#home")).not.toHaveAttribute(
    "data-entering",
    "true",
  );
};
for (const [width, height] of [
  [320, 568],
  [360, 740],
  [360, 640],
  [375, 667],
  [412, 915],
  [430, 932],
  [390, 844],
  [768, 1024],
  [1024, 900],
  [1024, 768],
  [1280, 720],
  [1366, 768],
  [1536, 864],
  [1280, 800],
  [1440, 900],
  [2560, 1440],
  [1920, 1080],
]) {
  test("responsive " + width + "x" + height, async ({ page }, info) => {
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
    await page.screenshot({ path: info.outputPath("opening.jpg") });
    const poster = page.locator("[data-poster]");
    await expect(poster).toBeVisible();
    await expect(poster).toHaveAttribute("src", /183.jpg/);
    expect(
      await poster.evaluate(
        (el: HTMLImageElement) =>
          el.complete && el.naturalWidth >= el.clientWidth,
      ),
    ).toBe(true);
    await expect(page.locator("h1 img")).toBeVisible();
    await expect(page.locator("h1")).toHaveCSS("opacity", "1");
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
    const reveal = (p: number) => hero(p * 90);
    if (width === 1440)
      expect(
        await page
          .locator("#tracks")
          .evaluate(
            (el) => (el.getBoundingClientRect().top + scrollY) / innerHeight,
          ),
      ).toBeCloseTo(5.758, 2);
    const title = page.locator("#home h1");
    const top = () => title.evaluate((el) => el.getBoundingClientRect().top);
    const initialTop = await top();
    await expect(page.locator("#home button.gold")).toBeHidden();
    await expect(page.locator("#home p")).toBeHidden();
    await reveal(0.12);
    await expect(title).toBeVisible();
    await expect(page.locator("header")).toBeHidden();
    await reveal(0.5);
    const castle = page.locator("[data-layer=castle]");
    const moon = page.locator("[data-layer=moon]");
    await expect(page.locator("[data-composite]")).toHaveCSS("opacity", "1");
    await expect(castle).toHaveCSS("opacity", "1");
    await expect(moon).toHaveCSS("opacity", "1");
    await expect(castle).toHaveCSS("z-index", "5");
    await expect(moon).toHaveCSS("z-index", "2");
    if (width === 1440)
      await page.screenshot({ path: info.outputPath("handoff.jpg") });
    await hero(91);
    await expect(title).toBeVisible();
    await expect(page.locator("#home button.gold")).toBeInViewport();
    expect(await top()).toBeGreaterThan(initialTop);
    await expect(title).toHaveCSS("filter", "blur(0px)");
    await expect.poll(() => alpha("#home p >> ..")).toBeCloseTo(1, 2);
    await expect(page.locator("[data-composite]")).toHaveCSS("opacity", "1");
    await page.screenshot({ path: info.outputPath("hero.jpg") });
    // Floating dust continues through the hold. The title stays locked while the camera pushes in.
    const hold = await top();
    for (const position of [101, 118]) {
      await hero(position);
      expect(await top()).toBe(hold);
      await expect(page.locator("[data-composite]")).toHaveCSS("opacity", "1");
    }
    await hero(110);
    const register = page.locator("#home button.gold");
    await register.click();
    await expect(page.locator("#registration")).toBeVisible();
    await page.keyboard.press("Escape");
    await page.locator("#home a[href='#about']").click({ trial: true });
    await reveal(0.4);
    await scene(page, "#home", 0);
    await hero(120);
    await expect(page.locator("header")).toHaveCSS("opacity", "1");
    const frames = page.locator(".bookFrames");
    const paragraph = page.locator(".hall article > p");
    const navRegister = page.locator("header .gold");
    await expect(navRegister).toBeHidden();
    await hero(190);
    await expect(title).toBeHidden();
    await expect(register).toBeHidden();
    await expect(page.locator(".hall")).toBeHidden();
    await hero(270);
    await expect(page.locator('[data-caption="beyond"]')).toHaveCSS(
      "opacity",
      "1",
    );
    await expect(page.locator(".hall")).toBeHidden();
    await expect(navRegister).toBeVisible();
    await expect(register).toBeHidden();
    await page.screenshot({ path: info.outputPath("valley.jpg") });
    expect(await alpha("[data-interior]")).toBe(0);
    await hero(293);
    await expect(page.locator("[data-pass]")).toHaveCSS("opacity", "1");
    expect(await alpha("[data-interior]")).toBe(0);
    await hero(305);
    expect(await alpha("[data-interior]")).toBeGreaterThan(0);
    await expect(page.locator("[data-poster]")).toBeHidden();
    await hero(heroLength);
    expect(await alpha("[data-interior]")).toBeCloseTo(1, 2);
    await page.screenshot({ path: info.outputPath("threshold.jpg") });
    await expect(page.locator("[data-composite]")).toBeHidden();
    await hall(80);
    await expect(register).toBeHidden();
    if (width > 1100) await expect(navRegister).toBeVisible();
    await expect(page.locator(".chapterIntro")).toHaveCSS("opacity", "1");
    await page.screenshot({ path: info.outputPath("chapter.jpg") });
    await expect(frames).toHaveAttribute("data-frame", "0");
    await expect(page.locator(".hall .heading")).toHaveCSS("opacity", "0");
    await hall(260);
    await expect(paragraph.first()).toBeInViewport({ ratio: 0.99 });
    await expect(page.locator(".bookSpace")).toBeInViewport({ ratio: 0.95 });
    await expect(paragraph.first()).toHaveCSS("opacity", "1");
    await expect(paragraph.last()).toHaveCSS("opacity", "0");
    await hall(441);
    await expect(frames).toHaveAttribute("data-frame", "174");
    await expect(page.locator(".hall .heading")).toHaveCSS("opacity", "1");
    for (const p of await paragraph.all()) {
      await expect(p).toHaveCSS("opacity", "1");
      // A short reading window scrolls the first paragraph away as the second enters.
      if (
        !(await page.locator(".reading[data-paged]").count()) ||
        (await p.evaluate((el) => el.matches("p:last-of-type")))
      )
        await expect(p).toBeInViewport({ ratio: 0.99 });
    }
    await expect(page.locator(".bookSpace")).toBeInViewport({ ratio: 0.95 });
    await expect(page.locator(".bookSpace")).toHaveCSS("opacity", "1");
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
    await expect(page.locator(".hall")).toBeVisible();
    await expect(page.locator(".bookSpace")).toHaveCSS("opacity", "0");
    await expect(page.locator(".nextChapter")).toHaveCSS("opacity", "1");
    await expect(page.locator("#tracks")).not.toBeInViewport();
    await page.screenshot({ path: info.outputPath("next.jpg") });
    await hall(375);
    await expect(frames).toHaveAttribute("data-frame", "145");
    await hall(55);
    await expect(frames).toHaveAttribute("data-frame", "0");
    await hero(265);
    await expect(navRegister).toBeVisible();
    await expect(register).toBeHidden();
    await hero(110);
    await expect(navRegister).toBeHidden();
    await expect(register).toBeVisible();
    await scene(page, "#timeline", 0.15);
    await page.screenshot({ path: info.outputPath("timeline.jpg") });
    await scene(page, "#grounds", 0.5);
    await expect(page.locator("#grounds")).toHaveAttribute("data-open", "true");
    const campus = page.locator(".paper img");
    await expect(campus).toBeInViewport({ ratio: 0.99 });
    const size = await campus.evaluate((img: HTMLImageElement) => [
      img.naturalWidth,
      img.naturalHeight,
      img.clientWidth,
      img.clientHeight,
    ]);
    expect(size.slice(0, 2)).toEqual([1564, 1006]);
    expect(size[2] / size[3]).toBeCloseTo(1564 / 1006, 1);
    await expect(page.locator(".mapLinks a").first()).toHaveAttribute(
      "href",
      (await campus.getAttribute("src")) as string,
    );
    await page.locator(".paper .hit").click();
    await expect(page.locator("#campus")).toBeVisible();
    await expect(page.locator("#campus a")).toHaveAttribute(
      "href",
      inventory.event.mapsUrl,
    );
    await page.keyboard.press("Escape");
    await page.screenshot({ path: info.outputPath("map.jpg") });
    await page.getByText("View full map", { exact: true }).click();
    await page.getByRole("button", { name: "Zoom in" }).click();
    await expect(page.locator("#atlas output")).toHaveText("150%");
    await page.keyboard.press("Escape");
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
  await expect(page.locator("#home")).toHaveAttribute("data-quality", "hd");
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
  await expect(page.locator(".journey li")).toHaveCount(0);
  await expect(page.locator(".notice")).toContainText(
    "Official schedule pending",
  );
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
  await expect(page.locator("[data-composite]")).toHaveCSS("opacity", "0");
  await expect(page.locator("[data-poster]")).toBeVisible();
  await expect(page.locator(".relic canvas")).toHaveCount(0);
});
test("a missing plane leaves the entire castle scene visible", async ({
  page,
}) => {
  await page.route("**/castle.webp*", (route) => route.abort());
  await enter(page);
  await scene(page, "#home", 115 / heroLength);
  await expect(page.locator("[data-poster]")).toBeVisible();
  await expect(page.locator("[data-composite]")).toHaveCSS("opacity", "0");
  await expect(page.locator("#home button.gold")).toBeVisible();
});
test("mobile touch", async ({ browser }) => {
  const page = await browser.newPage({
    hasTouch: true,
    viewport: { width: 390, height: 844 },
  });
  await enter(page);
  await scene(page, "#home", 240 / heroLength);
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
  await expect(loader.locator("span")).toHaveText("85%");
  await expect(loader.locator("[data-bat]")).toHaveCount(10);
  await expect(loader.locator("[data-cloud]")).toHaveCount(2);
  await expect(loader).toHaveCSS("background-image", /sky.webp/);
  await page.screenshot({ path: info.outputPath("loading.jpg") });
  resume();
  await expect(loader).toHaveAttribute("data-exiting", "true");
  await page.waitForTimeout(400);
  await expect(page.locator("body")).toHaveCSS("overflow", "hidden");
  await expect(page.locator("html")).toHaveCSS("overflow", "hidden");
  await expect(loader).toBeVisible();
  await expect(loader).toBeHidden();
  await expect(page.locator("[data-skip-intro]")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator("html")).not.toHaveCSS("overflow", "hidden");
  await page.screenshot({ path: info.outputPath("landing.jpg") });
  await scene(page, "#home", 0.02);
  await expect(page.locator("header")).toBeHidden();
  await scene(page, "#home", 0);
  await expect(page.locator("header")).toBeHidden();
  await expect(page.locator("h1")).toBeVisible();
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
  await expect(page.locator(".hall .button")).toHaveCount(0);
  await page.locator('header nav a[href="#tracks"]').click();
  await expect(page.locator("#tracks")).toBeInViewport();
});

test("missing Hall frames keep the static spread and both paragraphs", async ({
  page,
}) => {
  await page.route("**/great-hall/book/scroll.bin", (route) => route.abort());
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
  await scene(page, "#home", 115 / heroLength);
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
      const exterior = +getComputedStyle(home).getPropertyValue("--landscape");
      const interior = +getComputedStyle(
        document.querySelector("[data-interior]")!,
      ).opacity;
      const cover = +getComputedStyle(document.querySelector("[data-pass]")!)
        .opacity;
      if (Math.max(exterior, interior, cover) < 0.99)
        failures.add("gap at threshold");
      if (exterior && interior) failures.add("double exposure");
      if (seen(".hall") && seen("#home h1")) failures.add("title over book");
      if (!seen("header .gold") && !seen("#home .gold"))
        failures.add("missing registration");
    }
    return [...failures];
  });
  expect(violations).toEqual([]);
  await scene(page, "#home", 190 / heroLength);
  await page.screenshot({ path: info.outputPath("descent.jpg") });
  await scene(page, "#home", 255 / heroLength);
  await page.screenshot({ path: info.outputPath("valley-blend.jpg") });
  await scene(page, "#home", 265 / heroLength);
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
  await scene(page, "#home", 255 / heroLength);
  await page.screenshot({ path: info.outputPath("mobile-descent.jpg") });
});

test("hero ignores the pointer and chapter depth respects reduced motion", async ({
  page,
}, info) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await enter(page);
  await scene(page, "#home", 110 / heroLength);
  const hero = page.locator("#home h1, [data-layer], [data-poster]");
  const positions = () =>
    hero.evaluateAll((nodes) =>
      nodes.map((node) => {
        const { x, y, width, height } = node.getBoundingClientRect();
        return [x, y, width, height];
      }),
    );
  const settled = await positions();
  await page.mouse.move(80, 188);
  await page.mouse.move(1300, 700, { steps: 8 });
  expect(await positions()).toEqual(settled);
  await scene(page, "#home", 44 / heroLength);
  expect(await positions()).not.toEqual(settled);
  await scene(page, "#tracks", 0.1);
  const artwork = page.locator(".relic img, .journey img");
  await expect(artwork).toHaveCount(3);
  expect(
    await artwork.evaluateAll((nodes) =>
      nodes.every((node) => {
        const clip = getComputedStyle(node).clipPath;
        const id = clip.match(/#(cut-\w+)/)?.[1];
        return id && document.getElementById(id)?.querySelector("path");
      }),
    ),
  ).toBe(true);
  const orb = page.locator(".orrery").first();
  const matrix = () => orb.evaluate((el) => getComputedStyle(el).transform);
  const initial = await matrix();
  await page.locator("#tracks").evaluate((el) =>
    scrollTo({
      top: el.getBoundingClientRect().top + scrollY + 135,
      behavior: "instant",
    }),
  );
  await expect.poll(matrix).not.toBe(initial);
  await page
    .locator(".track")
    .first()
    .hover({ position: { x: 75, y: 127 } });
  await expect
    .poll(() =>
      orb.evaluate((el) =>
        parseFloat(getComputedStyle(el).getPropertyValue("--look-x")),
      ),
    )
    .toBeLessThan(-0.25);
  await page.screenshot({ path: info.outputPath("tracks.jpg") });
  await page.locator(".explore").click();
  await expect(page.getByRole("dialog", { name: "AI & ML" })).toBeVisible();
  await page.keyboard.press("Escape");
  await scene(page, "#prizes", 0.6);
  await page.locator(".treasure button").first().click();
  await expect(page.locator("#reward0")).toBeVisible();
  await page.screenshot({
    path: info.outputPath("prizes.jpg"),
    animations: "disabled",
  });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator(".relic img").first()).toHaveCSS(
    "transform",
    "none",
  );
  await expect
    .poll(() =>
      orb.evaluate((el) => getComputedStyle(el).getPropertyValue("--travel-y")),
    )
    .toBe("");
});

test("retina uses UHD planes and requests nearby book frames on demand", async ({
  browser,
}, info) => {
  const page = await browser.newPage({
    viewport: { width: 1470, height: 739 },
    deviceScaleFactor: 2,
  });
  const assets: string[] = [];
  page.on("request", (req) => {
    if (req.url().includes("/assets/"))
      assets.push(new URL(req.url()).pathname);
  });
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "deviceMemory", { value: 8 });
    Object.defineProperty(navigator, "hardwareConcurrency", { value: 8 });
  });
  await enter(page);
  await expect(page.locator("#home")).toHaveAttribute("data-quality", "uhd");
  expect(assets).not.toContain("/assets/great-hall/book/scroll.bin");
  expect(assets.some((url) => url.includes("001.jpg"))).toBe(false);
  for (const image of await page
    .locator("[data-poster],[data-layer] img")
    .all()) {
    await expect(image).toHaveJSProperty("naturalWidth", 3840);
    await expect(image).toHaveJSProperty("naturalHeight", 2160);
  }
  await page.screenshot({ path: info.outputPath("opening.png") });
  const start = assets.length;
  await scene(page, "#home", 120 / heroLength);
  await expect(page.locator("#home p")).toHaveText(
    "30-hour India’s premier Software + Hardware Hackathon where brilliant minds come together to transform ambitious ideas into meaningful innovations.",
  );
  await expect(page.locator("header nav")).toHaveCSS("border-radius", "21px");
  for (const el of await page.locator("#home .button").all())
    await expect(el).toHaveCSS("border-radius", "21px");
  await page.screenshot({ path: info.outputPath("hero.png") });
  await scene(page, "#home", 0);
  await scene(page, "#hall", 441 / hallLength);
  await expect(page.locator(".bookFrames")).toHaveAttribute(
    "data-frame",
    "174",
  );
  expect(
    assets.slice(start).filter((url) => /\/hero\/|scroll.bin/.test(url)),
  ).toEqual([]);
  expect(
    assets.slice(start).some((url) => url.includes("/book/frames/174.webp")),
  ).toBe(true);
  await page.close();
});

test("a modest device uses smaller planes and skips the pack when saving data", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1470, height: 739 });
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "deviceMemory", { value: 2 });
    Object.defineProperty(navigator, "connection", {
      value: { saveData: true },
    });
  });
  const urls: string[] = [];
  page.on("request", (req) => urls.push(req.url()));
  await enter(page);
  await expect(page.locator("#home")).toHaveAttribute("data-quality", "hd");
  expect(
    urls.some((url) => url.includes("/8k/") || url.includes("/scroll.bin")),
  ).toBe(false);
  await scene(page, "#home", 120 / heroLength);
  await expect(page.locator("#home button.gold")).toBeVisible();
});

test("short landscapes keep the hero controls and description on screen", async ({
  page,
}, info) => {
  await page.setViewportSize({ width: 844, height: 390 });
  await enter(page);
  for (const [width, height] of [
    [844, 390],
    [568, 320],
    [1100, 650],
    [1470, 739],
  ]) {
    await page.setViewportSize({ width, height });
    await scene(page, "#home", 120 / heroLength);
    for (const el of await page
      .locator("#home p, #home .button, #home small")
      .all()) {
      await expect(el).toBeInViewport({ ratio: 0.99 });
    }
    await page.screenshot({ path: info.outputPath(width + ".png") });
    for (const [index, units] of [260, 441].entries()) {
      await scene(page, "#hall", units / hallLength);
      const p = page.locator(".hall article > p").nth(index);
      await expect(p).toBeInViewport({ ratio: 0.99 });
      await expect(page.locator(".bookSpace")).toBeInViewport({ ratio: 0.95 });
      const navBottom = await page
        .locator("header")
        .evaluate((el) => el.getBoundingClientRect().bottom);
      expect(
        await p.evaluate((el) => el.getBoundingClientRect().top),
      ).toBeGreaterThan(navBottom);
    }
  }
});

for (const [width, height] of [
  [1470, 739],
  [390, 844],
]) {
  test(
    "automatic castle and moon entrance at " + width,
    async ({ page }, info) => {
      await page.setViewportSize({ width, height });
      await page.goto("/");
      const film = page.locator("[data-entrance]");
      await expect(page.locator("#home")).toHaveAttribute(
        "data-entering",
        "true",
        { timeout: 12000 },
      );
      await expect(page.locator("[data-hero-stage] h1")).toBeHidden();
      await expect(page.locator("a[href='#discovery']")).toBeHidden();
      for (const [time, label] of [
        [0.91, "mountains"],
        [2.15, "castle"],
        [3.5, "moon"],
        [5.05, "landscape"],
      ] as const) {
        await page.waitForFunction(
          (t) => document.querySelector("video")!.currentTime >= t,
          time,
          { timeout: 4000 },
        );
        expect(
          await film.evaluate((el) => +getComputedStyle(el).opacity),
        ).toBeGreaterThan(0.99);
        await page.screenshot({ path: info.outputPath(label + ".jpg") });
      }
      await expect(page.locator("#home")).toHaveAttribute(
        "data-loaded",
        "true",
      );
      await expect(page.locator("a[href='#discovery']")).toBeVisible();
      if (width === 1470) {
        // Scroll before the last frame. Both surfaces must track one camera
        // while the film is still visible and parallax has already started.
        await page.evaluate(() => scrollTo({ top: 90, behavior: "instant" }));
        await page.waitForFunction(
          () => {
            const film = document.querySelector("video")!;
            const opacity = +getComputedStyle(film).opacity;
            const home = document.querySelector("#home")!;
            return (
              opacity > 0 &&
              opacity < 0.95 &&
              +getComputedStyle(home).getPropertyValue("--compose") > 0 &&
              film.getBoundingClientRect().top ===
                document.querySelector("[data-poster]")!.getBoundingClientRect()
                  .top
            );
          },
          undefined,
          { timeout: 2500 },
        );
      }
      await expect(film).not.toHaveAttribute("src", /.+/);
      if (width === 1470) await scene(page, "#home", 0);
      await page.screenshot({ path: info.outputPath("settled.jpg") });
      await scene(page, "#home", 100 / heroLength);
      await expect(page.locator("#home .gold")).toBeVisible();
      await scene(page, "#home", 0);
      await expect(page.locator("[data-skip-intro]")).toBeHidden();
      await expect(page.locator("[data-poster]")).toBeVisible();
    },
  );
}
test("missing intro video cannot trap scrolling", async ({ page }) => {
  await page.route("**/rise.mp4", (route) => route.abort());
  await page.goto("/");
  await expect(page.locator("#home")).toHaveAttribute("data-loaded", "true", {
    timeout: 12000,
  });
  await expect(page.locator("[data-poster]")).toBeVisible();
  await scene(page, "#home", 100 / heroLength);
  await expect(page.locator("#home .gold")).toBeVisible();
});

test("one live renderer serves every discipline and suspends in reduced motion", async ({
  page,
}, info) => {
  await page.goto("/#tracks");
  const buttons = page.locator(".choices button");
  await expect(buttons).toHaveCount(6);
  await expect(page.locator(".relic")).toHaveAttribute(
    "data-rendered",
    "true",
    { timeout: 10000 },
  );
  for (let i = 0; i < 6; i++) {
    await buttons.nth(i).click();
    await expect(buttons.nth(i)).toHaveAttribute("aria-pressed", "true");
    const familiar = page.locator(".relic [data-familiar]");
    const kind = ["owl", "dragon", "fox", "stag", "alchemist", "phoenix"][i];
    await expect(familiar).toHaveAttribute("data-familiar", kind);
    await expect(familiar.locator("span")).toHaveCSS(
      "background-image",
      new RegExp(kind + ".webp"),
    );
    await expect(page.locator(".relic canvas")).toHaveCount(1);
    await expect(page.locator(".relic img")).toHaveCSS(
      "clip-path",
      new RegExp("cut-track" + i),
    );
    await page.waitForTimeout(500);
    await page.screenshot({ path: info.outputPath("model-" + i + ".jpg") });
  }
  await page.getByRole("button", { name: "Next discipline" }).click();
  await expect(page.locator(".trackInfo h3")).toHaveText("AI & ML");
  await expect(page.locator('.relic [data-familiar="owl"]')).toBeVisible();
  await page.getByRole("button", { name: "Previous discipline" }).click();
  await expect(page.locator('.relic [data-familiar="phoenix"]')).toBeVisible();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator(".relic canvas")).toHaveCount(0);
  await expect(page.locator(".relic img")).toHaveCSS("opacity", "1");
  await expect(
    page.locator("[data-familiar=phoenix] svg path").first(),
  ).toHaveCSS("animation-name", "none");
});

test("WebGL unavailable keeps the track browser and registration usable", async ({
  page,
}) => {
  await page.addInitScript(() =>
    Object.defineProperty(window, "WebGL2RenderingContext", {
      value: undefined,
    }),
  );
  await page.goto("/#tracks");
  await page
    .getByRole("button", { name: /Med Tech/ })
    .first()
    .click();
  await expect(page.locator(".relic canvas")).toHaveCount(0);
  await expect(page.locator(".relic img")).toHaveAttribute(
    "src",
    /track4.webp/,
  );
  await page.locator(".explore").click();
  await expect(page.locator("#discipline")).toContainText("fictional data");
  await page.keyboard.press("Escape");
  await page.locator("header .gold").click();
  await expect(page.locator("#registration")).toBeVisible();
});

test("slow intro can be skipped before the film is ready", async ({ page }) => {
  let resume!: () => void;
  const gate = new Promise<void>((resolve) => {
    resume = resolve;
  });
  await page.route("**/rise.mp4", async (route) => {
    await gate;
    await route.abort();
  });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await page.locator("[data-skip-intro]").click();
  await expect(page.locator("#home")).toHaveAttribute("data-loaded", "true");
  resume();
  await expect(page.locator("#loader")).toBeHidden();
  await expect(page.locator("[data-entrance]")).not.toHaveAttribute(
    "src",
    /.+/,
  );
});

test("venue, FAQ and footer anchors navigate without replaying the film", async ({
  page,
}, info) => {
  await page.goto("/#about");
  const nav = page.locator("header nav");
  await nav.getByText("Venue").click();
  await expect(page.locator(".hit")).toBeInViewport();
  await expect(nav.getByText("Venue")).toHaveAttribute(
    "aria-current",
    "location",
  );
  await nav.getByText("FAQ").click();
  await page.locator(".question button").first().click();
  await expect(page.locator(".knowledge")).toHaveAttribute(
    "data-active",
    "true",
  );
  await page.screenshot({ path: info.outputPath("faq.jpg") });
  await nav.getByText("Team").click();
  await expect(page.locator("#team")).toBeInViewport();
  await expect(page.locator("footer .wordmark img")).toHaveAttribute(
    "src",
    (await page.locator("#home h1 img").getAttribute("src"))!,
  );
  await expect(
    page.getByRole("link", { name: /InnoFusion 3.0/ }),
  ).toHaveAttribute("href", "https://www.innofusion.tech/");
  await page.screenshot({ path: info.outputPath("footer.jpg") });
  await page.locator(".up").click();
  await expect(page.locator('[href="#discovery"]')).toBeInViewport();
  await expect(page.locator("[data-entrance]")).not.toHaveAttribute(
    "src",
    /.+/,
  );
});

test("context loss restores the original illustration until the renderer returns", async ({
  page,
}) => {
  await page.goto("/#tracks");
  const stage = page.locator(".relic");
  await expect(stage).toHaveAttribute("data-rendered", "true", {
    timeout: 10000,
  });
  const ext = await page
    .locator(".relic canvas")
    .evaluateHandle((canvas: HTMLCanvasElement) =>
      canvas.getContext("webgl2")?.getExtension("WEBGL_lose_context"),
    );
  test.skip(
    !(await ext.evaluate((value) => !!value)),
    "WebGL context loss extension unavailable",
  );
  await ext.evaluate((value) => value!.loseContext());
  await expect(stage).toHaveAttribute("data-rendered", "false");
  await expect(stage.locator("img")).toHaveCSS("opacity", "1");
  await ext.evaluate((value) => value!.restoreContext());
  await expect(stage).toHaveAttribute("data-rendered", "true");
  await ext.dispose();
});

test("unavailable title and rejected autoplay preserve the event identity", async ({
  page,
}) => {
  await page.route("**/innofusion.webp", (r) => r.abort());
  await page.addInitScript(() => {
    HTMLMediaElement.prototype.play = () =>
      Promise.reject(new Error("Autoplay blocked"));
  });
  await page.goto("/");
  await expect(page.locator("#home")).toHaveAttribute("data-loaded", "true", {
    timeout: 12000,
  });
  await scene(page, "#home", 110 / heroLength);
  await expect(
    page.getByRole("heading", { level: 1, name: "InnoFusion 4.0" }),
  ).toBeVisible();
  await expect(page.locator("#home .gold")).toBeVisible();
});

test("automatic title persists on reverse and the session skips repeat playback", async ({
  page,
}) => {
  await enter(page);
  const title = page.locator("#home h1");
  await expect(title).toHaveCSS("opacity", "1");
  await scene(page, "#home", 0.7);
  await expect(title).toBeHidden();
  await scene(page, "#home", 0);
  await expect(title).toHaveCSS("opacity", "1");
  const movies: string[] = [];
  page.on("request", (r) => {
    if (r.url().includes("rise.mp4")) movies.push(r.url());
  });
  await page.reload();
  await expect(title).toHaveCSS("opacity", "1");
  expect(movies).toEqual([]);
});
test("all track dialogs and FAQ states preserve the inventory", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#tracks");
  const choices = page.locator(".choices button");
  await choices.first().focus();
  for (const [i, [name, description, prompt]] of inventory.tracks.entries()) {
    if (i) await page.keyboard.press("ArrowRight");
    await expect(choices.nth(i)).toBeFocused();
    await expect(page.locator(".trackInfo h3")).toHaveText(name);
    await expect(page.locator(".trackInfo small")).toContainText(
      inventory.guardians[i],
    );
    await page.locator(".explore").click();
    await expect(page.locator("#discipline p").first()).toHaveText(description);
    await expect(page.locator("#discipline p").nth(1)).toHaveText(prompt);
    await page.keyboard.press("Escape");
    await choices.nth(i).focus();
  }
  for (const [i, [question, answer]] of inventory.questions.entries()) {
    const button = page.locator(".question button").nth(i);
    await expect(button).toContainText(question);
    await button.click();
    await expect(page.locator("#answer" + i)).toHaveText(answer);
    await expect(button).toHaveAttribute("aria-expanded", "true");
    await button.click();
    await expect(button).toHaveAttribute("aria-expanded", "false");
  }
});
test("review the reversible handoffs and interactive poses", async ({
  page,
}, info) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await enter(page);
  async function capture(name: string) {
    await page.screenshot({ path: info.outputPath(name + ".jpg") });
  }
  for (const n of [140, 180, 215, 235, 255, 275, 295, 305, 315]) {
    await scene(page, "#home", n / heroLength);
    await capture("valley-" + n);
  }
  for (const n of [80, 195, 260, 375, 441, 544, 611]) {
    await scene(page, "#hall", n / hallLength);
    await capture("book-" + n);
  }
  await scene(page, "#prizes", 0.5);
  await page.waitForTimeout(950);
  await capture("vault");
  for (const chest of await page.locator(".treasure button").all()) {
    await chest.click();
    await expect(chest).toHaveAttribute("aria-expanded", "true");
    await expect(chest).toContainText("Close chest");
    await chest.click();
    await expect(chest).toHaveAttribute("aria-expanded", "false");
  }
  await page.goto("/#venue");
  await expect(page.locator(".paper .hit")).toBeInViewport();
  await expect(page.locator(".mapLinks a").last()).toHaveAttribute(
    "href",
    inventory.event.mapsUrl,
  );
  for (const n of [0, 0.18, 0.5, 0.84, 1, 0.5]) {
    await scene(page, "#grounds", n);
    await capture("map-" + n);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator("header .menu").click();
  await expect(page.locator("header .menu")).toHaveAttribute(
    "aria-expanded",
    "true",
  );
  await capture("mobile-menu");
  await page.keyboard.press("Escape");
  await expect(page.locator("header .menu")).toBeFocused();
});
