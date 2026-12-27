import type { CSSProperties } from "react";
import { range } from "../utilities/math";

// Physical travel in desktop viewport hundredths. CSS scales the unit for
// smaller screens. The sticky tracks and their navigation targets share it.
export const reveal = 90;
export const entranceSeconds = 3.45;
const smooth = (t: number) => t * t * (3 - 2 * t);
const hold = 34,
  descent = 111,
  beyond = 80;
const arrival = 100,
  opening = 185,
  magic = 195,
  closing = 145,
  handoff = 100;
export const descentStart = reveal + hold;
export const heroLength = descentStart + descent + beyond;
export const hallLength = arrival + opening + magic + closing + handoff;

function track(length: number, anchor: number) {
  return { "--travel": length, "--destination": anchor } as CSSProperties;
}
export const heroTrack = track(heroLength, reveal);
export const hallTrack = track(hallLength, arrival + opening + magic * 0.8);

export function heroScene(progress: number) {
  const at = progress * heroLength;
  const exit = range(at, descentStart, descentStart + descent);
  const valley = range(at, heroLength - beyond, heroLength);
  const pan = range(exit, 0.32, 1);
  // The dark arch is fully opaque before either scene changes behind it.
  const cover = smooth(range(valley, 0.34, 0.7));
  const interior = smooth(range(valley, 0.74, 1));
  const settle = range(at, 0, reveal);
  return {
    reveal: settle,
    compose: settle * settle * (3 - 2 * settle),
    navigation: smooth(range(settle, 0.48, 0.81)),
    titlePosition: smooth(range(settle, 0, 0.55)),
    title: 1 - smooth(range(exit, 0, 0.22)),
    details: range(settle, 0.48, 1) * (1 - range(exit, 0.09, 0.32)),
    pan: pan * pan * (3 - 2 * pan),
    caption:
      smooth(range(valley, 0, 0.18)) * (1 - smooth(range(valley, 0.61, 0.72))),
    cover,
    fog: smooth(range(pan, 0.16, 1)) * (1 - smooth(range(valley, 0.38, 0.7))),
    warmth: smooth(range(valley, 0.83, 1)),
    interior,
    landscape: 1 - smooth(range(valley, 0.7, 0.74)),
    push: range(at, reveal, descentStart + descent),
  };
}

export function hallScene(progress: number) {
  const at = progress * hallLength;
  const enter = range(at, 0, arrival);
  const open = range(at - arrival, 0, opening);
  const light = range(at - arrival - opening, 0, magic);
  const close = range(at - arrival - opening - magic, 0, closing);
  const next = range(at, hallLength - handoff, hallLength);

  // Feed the existing frame mapper its original opening, light and closing
  // cues. Keep the spread open until paragraph one has left the screen.
  const book =
    0.1 +
    0.35 * range(open, 0.12, 1) +
    0.325 * light +
    0.065 * range(close, 0.27, 0.4) + // frame 207, cover starts closing
    0.11 * range(close, 0.4, 0.82);
  return {
    book,
    register: range(enter, 0, 0.26),
    hall: progress > 0 ? 1 : 0,
    pageGlow:
      smooth(range(open, 0.31, 1)) *
      (0.46 + smooth(range(light, 0, 0.38)) * 0.54) *
      (1 - smooth(range(close, 0.33, 0.78))),
    bookLight: range(enter, 0, 0.52) * (1 - range(close, 0.83, 1)),
    sparks: range(close, 0.42, 0.9) * (1 - next),
    exit: range(close, 0.75, 1),
    chapter: range(enter, 0.31, 0.63) * (1 - range(open, 0, 0.12)),
    heading: range(open, 0.21, 0.48) * (1 - range(close, 0.65, 0.78)),
    first: range(open, 0.4, 0.72) * (1 - range(close, 0, 0.27)),
    second: range(light, 0.12, 0.52) * (1 - range(close, 0.49, 0.65)),
    pan: smooth(range(light, 0.04, 0.67)),
    imagination: range(next, 0, 0.22) * (1 - range(next, 0.8, 1) * 0.25),
  };
}
