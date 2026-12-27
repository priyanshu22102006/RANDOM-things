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
    expect(Math.max(h.landscape, h.interior, h.cover)).toBe(1);
    expect(h.landscape * h.interior).toBe(0);
    if (h.pan > 0) expect(h.title + h.details).toBe(0);
    if (h.caption > 0) expect(h.pan).toBe(1);
    if (g.chapter > 0)
      expect(g.first + g.second + g.heading + bookFrame(g.book)).toBe(0);
    if (g.imagination > 0)
      expect(g.bookLight + g.heading + g.first + g.second).toBe(0);
  }
  expect(heroScene(1).interior).toBe(1);
  expect(hallScene(0.0001).hall).toBe(1);
  expect(heroScene(1).landscape).toBe(0);
  expect(hallScene(0).hall).toBe(0);
  expect(heroScene(272 / heroLength).caption).toBe(1);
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

import { heroSize } from "../src/rendering/heroAssets";
test("choose scroll assets for physical pixels and the portrait crop", () => {
  expect(heroSize(390, 844, 3, true)).toBe("portrait");
  expect(heroSize(1440, 900, 1, false)).toBe("hd");
  expect(heroSize(1440, 900, 1, false, true)).toBe("hd");
  expect(heroSize(1470, 739, 2, false)).toBe("uhd");
  expect(heroSize(1470, 739, 2, false, true)).toBe("hd");
  expect(heroSize(3840, 2160, 2, false)).toBe("uhd");
});

import { createElement } from "react";
import { extend, createRoot, act, type RootStore } from "@react-three/fiber";
import * as THREE from "three";
import { Artefact } from "../src/three/Artefacts";
import { tracks } from "../src/content/copy";

test("each discipline mounts finite animated geometry on both quality tiers", async () => {
  extend(
    Object.fromEntries(
      Object.entries(THREE).filter(([, v]) => typeof v === "function"),
    ) as import("@react-three/fiber").Catalogue,
  );
  const target = new EventTarget();
  const root = createRoot(target);
  // Exercise Fiber reconciliation and useFrame with an inert renderer. GPU
  // output and context restoration are checked separately in Playwright.
  const renderer = {
    render() {},
    setSize() {},
    setPixelRatio() {},
    domElement: target,
  };
  await root.configure({
    gl: renderer,
    frameloop: "never",
    size: { width: 440, height: 380, top: 0, left: 0 },
  });
  let store!: RootStore;
  try {
    expect(tracks).toHaveLength(6);
    for (const compact of [false, true]) {
      for (let index = 0; index < tracks.length; index++) {
        await act(async () => {
          store = root.render(
            createElement(Artefact, { index, compact, key: index }),
          );
        });
        const state = store.getState();
        state.pointer.set(0.3, -0.1);
        state.advance(1);
        const bounds = new THREE.Box3().setFromObject(state.scene);
        expect(bounds.isEmpty()).toBe(false);
        expect(bounds.getSize(new THREE.Vector3()).length()).toBeLessThan(6);
        const first = bounds.min.clone();
        state.advance(1.05);
        expect(bounds.setFromObject(state.scene).min.equals(first)).toBe(false);
        let meshes = 0;
        state.scene.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            meshes++;
            expect(child.matrixWorld.elements.every(Number.isFinite)).toBe(
              true,
            );
          }
        });
        expect(meshes).toBeGreaterThan(5);
        expect(meshes).toBeLessThan(80);
      }
    }
  } finally {
    await act(async () => root.unmount());
  }
});

test("scrolling never supplies event progress or placeholder milestones", () => {
  expect(milestones.every((m) => !/^Milestone \d+$/.test(m.name))).toBe(true);
  const items = [
    { id: "first", name: "First", date: null, description: "", icon: null },
    { id: "second", name: "Second", date: null, description: "", icon: null },
  ];
  expect(activeIndex(items, "second")).toBe(1);
  expect(lineFraction(1, activeIndex(items, null), 2)).toBe(0);
  expect(lineFraction(1, activeIndex(items, "first"), 2)).toBe(0.25);
});

test("camera and book cues reverse without accumulating state", () => {
  const positions = Array.from({ length: 201 }, (_, i) => i / 200);
  const sample = (p: number) => [heroScene(p), hallScene(p)];
  const forward = positions.map(sample);
  expect(positions.reverse().map(sample).reverse()).toEqual(forward);
  const travel = 1 + heroLength * 0.0082 + hallLength * 0.003;
  expect(travel).toBeGreaterThan(8.2585 * 0.65);
  expect(travel).toBeLessThan(8.2585 * 0.75);
});

import inventory from "./event-copy.json";
import { event, branding, chapters, navigation } from "../src/config/event";
import { questions } from "../src/content/copy";
test("approved copy, questions, links and organizer inputs stay intact", () => {
  expect({ event, branding, chapters, navigation, tracks, questions }).toEqual({
    event: inventory.event,
    branding: inventory.branding,
    chapters: inventory.chapters,
    navigation: inventory.navigation,
    tracks: inventory.tracks,
    questions: inventory.questions,
  });
});
test("the opening title no longer waits for scroll, and the pass conceals the cut", () => {
  expect(heroScene(0).title).toBe(1);
  expect(heroScene(0).details).toBe(0);
  expect(heroScene(270 / heroLength).interior).toBe(0);
  for (const at of [291, 292, 293, 294]) {
    const scene = heroScene(at / heroLength);
    expect(scene.cover).toBe(1);
    expect(scene.interior).toBe(0);
  }
  expect(hallScene(80 / hallLength).pageGlow).toBe(0);
  expect(hallScene(441 / hallLength).pageGlow).toBe(1);
  expect(hallScene(611 / hallLength).pageGlow).toBe(0);
});
