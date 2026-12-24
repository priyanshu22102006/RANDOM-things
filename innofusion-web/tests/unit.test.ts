import { test, expect } from "vitest";
import { activeIndex, lineFraction, milestones } from "../src/config/timeline";
import { opening, slot } from "../src/utilities/math";
import frames from "../src/rendering/frames.json";
test("preserves logical timing", () => {
  expect(frames).toHaveLength(183);
  expect(new Set(frames).size).toBe(149);
  expect([-0.1, 0, 0.5, 1, 2].map(slot)).toEqual([0, 0, 91, 182, 182]);
});
test("activation is independent of scroll", () => {
  expect(activeIndex(milestones, null)).toBe(-1);
  expect(activeIndex(milestones, "unknown")).toBe(-1);
  for (let i = -1; i < 5; i++) {
    const cap = i < 0 ? 0 : (i + 0.5) / 5;
    expect(lineFraction(1, i, 5)).toBe(cap);
    for (const p of [-1, 0, 0.2, 0.9, 2, 0.6, 0])
      expect(lineFraction(p, i, 5)).toBeLessThanOrEqual(cap);
  }
  expect(lineFraction(1, 0, 5)).toBe(0.1);
});
test("reversible roll", () =>
  expect([0, 0.4, 0.6, 1, 0.5, 0].map(opening)).toEqual([0, 1, 1, 0, 1, 0]));

import { bookFrame, bookSource } from "../src/rendering/book";
import manifest from "../public/assets/great-hall/book/frame-manifest.json";
test("Hall cues hold the closed ends and preserve source order", () => {
  expect([0, 0.1, 0.3, 0.45, 0.6, 0.8, 0.95, 1].map(bookFrame)).toEqual([
    0, 0, 72, 119, 145, 198, 239, 239,
  ]);
  const indices = Array.from({ length: 10001 }, (_, n) => bookFrame(n / 10000));
  expect([...new Set(indices)]).toEqual(manifest.frames.map((f) => f.index));
  for (const frame of manifest.frames)
    expect(bookSource(frame.index)).toBe(
      "/assets/great-hall/book/" + frame.file,
    );
});

import {
  hallScene,
  heroScene,
  heroLength,
  hallLength,
} from "../src/animation/journey";
test("the descent and all three captions have exclusive stages", () => {
  for (let i = 0; i <= 1000; i++) {
    const h = heroScene(i / 1000),
      g = hallScene(i / 1000);
    if (h.pan > 0) expect(h.title + h.details).toBe(0);
    if (h.caption > 0) expect(h.pan).toBe(1);
    if (g.chapter > 0)
      expect(g.first + g.second + g.heading + bookFrame(g.book)).toBe(0);
    if (g.imagination > 0)
      expect(g.hall + g.heading + g.first + g.second).toBe(0);
  }
  expect(heroScene(1).landscape).toBe(0);
  expect(hallScene(0).hall).toBe(0);
  expect(heroScene(680 / heroLength).caption).toBe(1);
  expect(hallScene(80 / hallLength).chapter).toBe(1);
  expect(hallScene(670 / hallLength).imagination).toBe(1);
});
test("the book follows the complete shot with independent paragraph exits", () => {
  const frames = new Set<number>();
  for (let n = 0; n <= 10000; n++)
    frames.add(bookFrame(hallScene(n / 10000).book));
  expect([...frames]).toEqual(manifest.frames.map((f) => f.index));
  const early = hallScene(540 / hallLength),
    late = hallScene(568 / hallLength);
  expect(early.first).toBe(0);
  expect(early.second).toBe(1);
  expect(bookFrame(early.book)).toBeGreaterThanOrEqual(207);
  expect(late.second).toBeLessThan(1);
  expect(late.heading).toBe(1);
});
