import { test, expect } from "@playwright/test";
test("local rendering measurements", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.addInitScript(() => {
    const metrics = { cls: 0, lcp: 0 };
    Object.assign(window, { metrics });
    new PerformanceObserver((list) => {
      for (const e of list.getEntries() as (PerformanceEntry & {
        hadRecentInput: boolean;
        value: number;
      })[])
        if (!e.hadRecentInput) metrics.cls += e.value;
    }).observe({ type: "layout-shift", buffered: true });
    new PerformanceObserver((list) => {
      for (const e of list.getEntries()) metrics.lcp = e.startTime;
    }).observe({ type: "largest-contentful-paint", buffered: true });
  });
  await page.goto("/");
  await page.waitForSelector("[data-loaded=true]");
  await page.waitForTimeout(1050);
  const result = await page.evaluate(async () => {
    const resources = performance.getEntriesByType(
      "resource",
    ) as PerformanceResourceTiming[];
    const initialBytes = resources.reduce((sum, e) => sum + e.transferSize, 0);
    const js = resources
      .filter((e) => e.name.includes(".js"))
      .reduce((sum, e) => sum + e.transferSize, 0);
    const heroResources = resources.filter((e) =>
      e.name.includes("/hero/arrival/"),
    );
    const heroTransfer = heroResources.reduce(
      (total, e) => total + e.transferSize,
      0,
    );
    const imageBytes = [
      ...document.querySelectorAll<HTMLImageElement>(
        "[data-poster], [data-layer] img",
      ),
    ].reduce((n, img) => n + 4 * img.naturalWidth * img.naturalHeight, 0);
    const packRequested = resources.some((e) => e.name.endsWith("scroll.bin"));
    const samples = new Set<string>();
    const start = performance.now();
    const frames = await new Promise<number>((resolve) => {
      let frames = 0;
      const tick = (now: number) => {
        const fraction = Math.min((now - start) / 2800, 1);
        scrollTo({
          top:
            (document.querySelector("#home")!.clientHeight - innerHeight) *
            fraction,
          behavior: "instant",
        });
        samples.add(
          document
            .querySelector<HTMLElement>("#home")!
            .style.getPropertyValue("--compose"),
        );
        frames++;
        if (fraction < 1) requestAnimationFrame(tick);
        else resolve(frames);
      };
      requestAnimationFrame(tick);
    });
    return {
      heroTransfer,
      imageBytes,
      packRequested,
      initialBytes,
      js,
      frames,
      distinct: samples.size,
      fps: Math.round((frames * 1000) / (performance.now() - start)),
      ...Reflect.get(window, "metrics"),
    };
  });
  console.log("Local Chrome", JSON.stringify(result));
  expect(result.packRequested).toBe(false);
  expect(result.imageBytes).toBeLessThanOrEqual(4 * 4 * 3840 * 2160);
  expect(result.distinct).toBeGreaterThan(1);
});
