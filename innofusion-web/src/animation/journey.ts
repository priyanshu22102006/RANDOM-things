import type { CSSProperties } from "react";
import { range } from "../utilities/math";

// Physical travel in desktop viewport hundredths. CSS scales the unit for
// smaller screens. The sticky tracks and their navigation targets share it.
const reveal = 330,
  hold = 110,
  descent = 175,
  beyond = 130;
const arrival = 100,
  opening = 185,
  magic = 195,
  closing = 145,
  handoff = 100;
export const heroLength = reveal + hold + descent + beyond;
export const hallLength = arrival + opening + magic + closing + handoff;

function track(length: number, anchor: number) {
  return { "--travel": length, "--destination": anchor } as CSSProperties;
}
export const heroTrack = track(heroLength, reveal);
export const hallTrack = track(hallLength, arrival + opening + magic * 0.8);

export function heroScene(progress: number) {
  const at = progress * heroLength;
  const exit = range(at, reveal + hold, reveal + hold + descent);
  const valley = range(at, heroLength - beyond, heroLength);
  const pan = range(exit, 0.34, 1);
  return {
    reveal: range(at, 0, reveal),
    title: 1 - range(exit, 0, 0.2),
    details: 1 - range(exit, 0.09, 0.32),
    pan: pan * pan * (3 - 2 * pan),
    caption: range(valley, 0, 0.22) * (1 - range(valley, 0.66, 0.8)),
    landscape: 1 - range(valley, 0.8, 0.98),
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
    hall: range(enter, 0.06, 0.49) * (1 - range(close, 0.85, 1)),
    chapter: range(enter, 0.31, 0.63) * (1 - range(open, 0, 0.12)),
    heading: range(open, 0.21, 0.48) * (1 - range(close, 0.65, 0.78)),
    first: range(open, 0.4, 0.72) * (1 - range(close, 0, 0.27)),
    second: range(light, 0.12, 0.52) * (1 - range(close, 0.49, 0.65)),
    pan: range(light, 0.18, 0.63) * (1 - range(close, 0.65, 0.8)),
    imagination: range(next, 0, 0.22) * (1 - range(next, 0.78, 1)),
  };
}
