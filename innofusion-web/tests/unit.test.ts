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
