import { quality } from "./quality";
import { range } from "../utilities/math";

const directory = "/assets/great-hall/book/";
export const openBook = directory + "open-book.webp";
export const closedBook = directory + "closed-book.webp";
export function bookSource(index: number) {
  if (index === 0) return closedBook;
  if (index === 116) return openBook;
  return directory + "frames/" + String(index).padStart(3, "0") + ".webp";
}

// Source frame indices, including the two stationary ends of the shot.
const cues = [
  [0.1, 0],
  [0.11, 17],
  [0.28, 66],
  [0.3, 72],
  [0.405, 103],
  [0.45, 119],
  [0.6, 145],
  [0.69, 169],
  [0.8, 198],
  [0.84, 207],
  [0.945, 230],
  [0.95, 239],
];

export function bookFrame(progress: number) {
  for (let i = 1; i < cues.length; i++) {
    const [end, to] = cues[i];
    if (progress <= end) {
      const [start, from] = cues[i - 1];
      return Math.round(from + (to - from) * range(progress, start, end));
    }
  }
  return 239;
}

export function mountBook(section: HTMLElement) {
  const host = section.querySelector<HTMLElement>(".bookFrames")!;
  const { compact, light } = quality();
  const cache = new Map<number, HTMLImageElement>();
  const pending = new Set<number>();
  const failed = new Set<number>();
  let target = 0;
  let painted = 0;
  let direction = 1;
  let nearby = false;
  let stopped = false;
  let raf = 0;

  function schedule() {
    if (nearby && !stopped && !raf) raf = requestAnimationFrame(paint);
  }

  async function load(index: number) {
    pending.add(index);
    const image = new Image();
    image.alt = "";
    image.fetchPriority = index === target ? "auto" : "low";
    image.src = bookSource(index);
    try {
      await image.decode();
      if (!stopped && nearby) cache.set(index, image);
    } catch {
      failed.add(index);
    } finally {
      pending.delete(index);
      schedule();
    }
  }

  function paint() {
    raf = 0;
    if (!nearby || stopped) return;
    if (failed.has(target)) {
      // Reveal the static spread and readable copy, without changing page height.
      stopped = true;
      section.setAttribute("data-book-static", "");
      host.replaceChildren();
      delete host.dataset.frame;
      cache.clear();
      return;
    }
    // A fling can advance faster than decode. Present the closest ready
    // frame between the last paint and the target, never a stale overshoot.
    let next = painted;
    for (const index of cache.keys()) {
      if (target > painted && index > next && index <= target) next = index;
      if (target < painted && index < next && index >= target) next = index;
    }
    const frame = cache.get(next);
    if (frame && frame !== host.firstChild) {
      host.replaceChildren(frame);
      host.dataset.frame = String(next);
      painted = next;
    }
    const wanted = (
      target === 0
        ? [0, 17, 18, 19, 20, 21]
        : [0, 1, 2, -1, 3, 4, -2, 5].map((n) => target + n * direction)
    ).slice(0, light ? 1 : compact ? 4 : 8);
    for (const index of cache.keys()) {
      if (!wanted.includes(index)) cache.delete(index);
    }
    for (const index of wanted) {
      if (pending.size >= (compact ? 2 : 3)) break;
      if (
        index < 0 ||
        index > 239 ||
        cache.has(index) ||
        pending.has(index) ||
        failed.has(index)
      )
        continue;
      void load(index);
    }
  }

  const observer = new IntersectionObserver(
    ([entry]) => {
      nearby = entry.isIntersecting;
      if (!nearby) cache.clear();
      else schedule();
    },
    { rootMargin: "100% 0px" },
  );
  observer.observe(section);

  return {
    seek(progress: number) {
      const index = bookFrame(progress);
      if (target === index) return;
      direction = Math.sign(index - target);
      target = index;
      schedule();
    },
    destroy() {
      stopped = true;
      observer.disconnect();
      cancelAnimationFrame(raf);
      cache.clear();
      host.replaceChildren();
      delete host.dataset.frame;
      section.removeAttribute("data-book-static");
    },
  };
}
