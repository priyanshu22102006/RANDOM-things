import { heroScene } from "./journey";
import { sequence } from "@/rendering/sequence";
import frames from "@/rendering/frames.json";
import { range } from "@/utilities/math";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";
export function mountHero(root: HTMLElement) {
  gsap.registerPlugin(ScrollTrigger);
  const loader = root.querySelector<HTMLElement>("#loader")!;
  const progress = loader.querySelector("span")!;
  const canvas = root.querySelector("canvas")!;
  const poster = root.querySelector<HTMLImageElement>("[data-poster]")!;
  const layers = [...root.querySelectorAll<HTMLImageElement>("picture img")];
  const heading = root.querySelector<HTMLImageElement>("h1 img")!;
  let disposed = false,
    layered = false;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const phone = matchMedia("(max-width:650px) and (orientation:portrait)");
  root.dataset.loaded = "false";
  const stage = canvas.closest("div")!.parentElement!;
  const header = document.querySelector("header")!;
  stage.inert = header.inert = true;
  let exitMotion: gsap.core.Timeline | undefined;
  function reveal() {
    if (disposed) return;
    root.dataset.loaded = "true";
    stage.inert = header.inert = false;
    ScrollTrigger.refresh();
  }
  function part() {
    if (disposed) return;
    if (reduced.matches) {
      reveal();
      return;
    }
    loader.dataset.exiting = "true";
    exitMotion = gsap.timeline({
      onComplete: reveal,
      defaults: { ease: "power2.inOut", force3D: true },
    });
    exitMotion
      .to(
        loader.querySelectorAll("[data-part]"),
        {
          x: (_, el) => Number(el.dataset.part) * innerWidth * 1.35,
          duration: 1.18,
        },
        0,
      )
      .to(loader, { opacity: 0, duration: 1.32 }, 0);
  }
  const sky = new Image();
  sky.src = "/assets/art/sky.webp";
  let painted!: () => void;
  const firstPaint = new Promise<void>((resolve) => {
    painted = resolve;
  });
  const tasks = [
    Promise.resolve(frames.length),
    document.fonts.load("16px Inter"),
    document.fonts.load("24px Cormorant"),
    sky.decode(),
    poster.decode().catch(() => {
      poster.style.opacity = "0";
    }),
    heading.decode(),
    firstPaint,
    ...layers.map((im) => im.decode()),
  ];
  let settled = 0;
  // Each rejected asset uses its static CSS, font or poster fallback.
  Promise.all(
    tasks.map((task) =>
      task
        .catch(() => undefined)
        .then(() => {
          if (!disposed)
            progress.textContent =
              Math.floor((++settled * 100) / tasks.length) + "%";
        }),
    ),
  ).then(part);
  let player: ReturnType<typeof sequence> | undefined;
  let progressRatio = 0;
  const page = document.documentElement.style;
  // The sticky stage supplies pinning. Every reveal shares this one playhead.
  function render() {
    const scene = heroScene(progressRatio);
    const p = reduced.matches ? 1 : scene.reveal;
    const intro = range(p, 0.35, 0.75);
    const title = reduced.matches ? 1 : intro * scene.title;
    const details = reduced.matches ? 1 : range(p, 0.75, 1) * scene.details;
    const pan = reduced.matches ? 0 : scene.pan;
    const landscape = reduced.matches ? 1 : scene.landscape;
    const caption = reduced.matches ? 0 : scene.caption;
    const cue = 1 - range(p, 0, 0.09);
    player?.seek(p);
    // Finish blending the aligned composite before moving its opaque foreground.
    const depth = reduced.matches
      ? 1
      : range(p, 0.92, 1) * (1 - range(scene.pan, 0, 0.35));
    const blend = layered ? (reduced.matches ? 1 : range(p, 0.9, 0.92)) : 0;
    page.setProperty("--nav", String(intro));
    page.setProperty("--nav-visible", intro > 0 ? "visible" : "hidden");
    root.style.setProperty("--intro", String(title));
    root.style.setProperty("--rise", String(1 - range(p, 0.75, 1)));
    root.style.setProperty(
      "--rim",
      reduced.matches ? "0" : String(1 - scene.details),
    );
    root.style.setProperty("--title-visible", title > 0 ? "visible" : "hidden");
    root.style.setProperty("--descent", String(pan));
    root.style.setProperty("--valley", String(range(pan, 0.35, 0.72)));
    root.style.setProperty("--landscape", String(landscape));
    root.style.setProperty("--beyond", String(caption));
    root.toggleAttribute("data-beyond", caption > 0);
    stage.style.visibility = landscape > 0 ? "visible" : "hidden";
    root.style.setProperty("--details", String(details));
    root.style.setProperty(
      "--details-visible",
      details > 0 ? "visible" : "hidden",
    );
    root.style.setProperty("--cue", String(cue));
    root.style.setProperty("--cue-visible", cue > 0 ? "visible" : "hidden");
    root.style.setProperty("--blend", String(blend));
    root.style.setProperty("--moon", -depth * 1.6 + "%");
    root.style.setProperty("--castle", -depth * 6 + "%");
    root.style.setProperty("--scale", String(1 + 0.02 * depth));
  }
  // Native sticky positioning supplies the pin. Read progress directly so
  // a jump or refresh sets all outgoing layers before the next paint.
  function sync(trigger: ScrollTrigger) {
    progressRatio = trigger.progress;
    render();
  }
  const timeline = ScrollTrigger.create({
    trigger: root,
    start: "top top",
    end: () => "+=" + (root.offsetHeight - stage.offsetHeight),
    onUpdate: sync,
    onRefresh: (trigger) => {
      player?.resize();
      sync(trigger);
    },
  });
  sync(timeline);
  let generation = 0;
  function setup() {
    const current = ++generation;
    player?.destroy();
    player = undefined;
    layered = false;
    Promise.all(layers.map((im) => im.decode())).then(
      () => {
        if (!disposed && current === generation) {
          layered = true;
          render();
        }
      },
      () => {},
    );
    if (!reduced.matches) player = sequence(canvas, phone.matches, painted);
    else painted();
    render();
  }
  setup();
  phone.addEventListener("change", setup);
  reduced.addEventListener("change", setup);
  return () => {
    disposed = true;
    exitMotion?.kill();

    stage.inert = header.inert = false;
    loader.removeAttribute("data-exiting");
    gsap.set([loader, ...loader.querySelectorAll("[data-part]")], {
      clearProps: "transform,opacity",
    });
    phone.removeEventListener("change", setup);
    reduced.removeEventListener("change", setup);
    root.removeAttribute("data-beyond");
    stage.style.removeProperty("visibility");
    timeline.kill();
    page.removeProperty("--nav");
    page.removeProperty("--nav-visible");
    player?.destroy();
  };
}
