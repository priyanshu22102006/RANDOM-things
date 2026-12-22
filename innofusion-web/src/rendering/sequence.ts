import frames from "./frames.json";
import { heroFrame } from "./heroAssets";
import { slot } from "@/utilities/math";
type Picture = ImageBitmap | HTMLImageElement;
function release(im: Picture) {
  if ("close" in im) im.close();
}
async function decode(url: string, signal: AbortSignal): Promise<Picture> {
  const resp = await fetch(url, { signal });
  if (!resp.ok) throw Error("image unavailable");
  const blob = await resp.blob();
  if (typeof createImageBitmap === "function") {
    try {
      return await createImageBitmap(blob);
    } catch {
      /* try native decoder */
    }
  }
  const im = new Image();
  im.src = URL.createObjectURL(blob);
  try {
    await im.decode();
    return im;
  } finally {
    URL.revokeObjectURL(im.src);
  }
}
export function sequence(
  canvas: HTMLCanvasElement,
  small: boolean,
  ready: () => void,
) {
  const ctx = canvas.getContext("2d");
  const cache = new Map<string, Picture>(),
    pending = new Map<string, AbortController>(),
    failed = new Set<string>();
  const limit = small ? 7 : 8;
  let target = 0,
    direction = 1,
    drawn = "",
    raf = 0,
    disposed = false,
    painted = false;
  function paint() {
    raf = 0;
    if (!ctx || disposed) return;
    const closest = [...cache.keys()].sort(
      (a, b) =>
        Math.abs(Number(a) - target - 1) - Math.abs(Number(b) - target - 1),
    )[0];
    const id = cache.has(frames[target]) ? frames[target] : closest;
    const im = cache.get(id);
    if (!im || drawn === id) return;
    // Never replace a closer painted frame with a late, more distant decode.
    if (
      drawn &&
      Math.abs(Number(drawn) - target - 1) <=
        Math.abs(Number(id) - target - 1) &&
      id !== frames[target]
    )
      return;
    // Match object-fit: cover when height drives the crop, keeping the DPR and source caps.
    const scale = Math.min(
      1,
      Math.max(canvas.clientWidth / im.width, canvas.clientHeight / im.height) *
        Math.min(devicePixelRatio, small ? 1.5 : 2),
    );
    if (!scale) return;
    const width = Math.round(im.width * scale);
    if (canvas.width !== width) {
      canvas.width = width;
      canvas.height = Math.round(im.height * scale);
    }
    ctx.drawImage(im, 0, 0, canvas.width, canvas.height);
    drawn = id;
    canvas.dataset.frame = id;
    if (!painted) {
      painted = true;
      ready();
    }
  }
  function schedule() {
    if (!raf) raf = requestAnimationFrame(paint);
  }
  async function load(id: string, controller: AbortController) {
    for (let n = 0; n < 2; n++) {
      if (controller.signal.aborted) return;
      const timeout = setTimeout(() => controller.abort(), 4500);
      try {
        const im = await decode(heroFrame(id, small), controller.signal);
        if (controller.signal.aborted || disposed) {
          release(im);
          return;
        }
        if (cache.size >= limit) {
          const victim = [...cache.keys()].sort(
            (a, b) =>
              Math.abs(Number(b) - target - 1) -
              Math.abs(Number(a) - target - 1),
          )[0];
          release(cache.get(victim)!);
          cache.delete(victim);
        }
        cache.set(id, im);
        schedule();
        return;
      } catch {
        if (
          n === 1 ||
          (controller.signal.aborted && pending.get(id) === controller)
        )
          failed.add(id);
      } finally {
        clearTimeout(timeout);
      }
    }
  }
  function pump() {
    if (disposed) return;
    const ids = [
      ...new Set(
        [0, 1, -1, 2, 3, -2, 4, 5, 6, 7]
          .map((i) => frames[target + i * direction])
          .filter(Boolean),
      ),
    ].slice(0, limit);
    // Hold the closest ready neighbor through the next paint, even when
    // a large seek has moved the prediction window beyond it.
    const nearest = [...cache.keys()].sort(
      (a, b) =>
        Math.abs(Number(a) - target - 1) - Math.abs(Number(b) - target - 1),
    )[0];
    if (nearest && !ids.includes(nearest) && !cache.has(ids[0]))
      ids.splice(limit - 1, 1, nearest);
    for (const [id, im] of cache) {
      if (!ids.includes(id)) {
        release(im);
        cache.delete(id);
      }
    }
    // A lead request must be allowed to finish even under continuous input.
    const lead = pending.keys().next().value;
    for (const [id, c] of pending) {
      if (id !== lead && !ids.includes(id)) {
        pending.delete(id);
        c.abort();
      }
    }
    for (const id of ids) {
      if (pending.size >= (small ? 2 : 3)) break;
      if (cache.has(id) || pending.has(id) || failed.has(id)) continue;
      const c = new AbortController();
      pending.set(id, c);
      load(id, c).finally(() => {
        if (pending.get(id) === c) {
          pending.delete(id);
          pump();
        }
      });
    }
    // Fall back to the prepared poster if the opening window cannot render.
    if (!painted && (!ctx || (!pending.size && !cache.size))) {
      painted = true;
      ready();
    }
    schedule();
  }
  pump();
  return {
    seek(p: number) {
      const next = slot(p);
      if (target === next) return;
      direction = next > target ? 1 : -1;
      target = next;
      pump();
    },
    resize() {
      drawn = "";
      schedule();
    },
    destroy() {
      disposed = true;
      cancelAnimationFrame(raf);
      pending.forEach((c) => c.abort());
      cache.forEach(release);
      cache.clear();
    },
  };
}
