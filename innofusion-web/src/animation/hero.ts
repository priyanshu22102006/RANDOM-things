import {
  descentStart,
  entranceSeconds,
  heroLength,
  heroScene,
  reveal as revealLength,
} from "./journey";
import {
  entranceSource,
  heroSize,
  heroFrame,
  heroLayer,
} from "@/rendering/heroAssets";
import { quality } from "@/rendering/quality";
import { range } from "@/utilities/math";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";
export function mountHero(root: HTMLElement) {
  gsap.registerPlugin(ScrollTrigger);
  const loader = root.querySelector<HTMLElement>("#loader")!;
  const progress = loader.querySelector("span")!;
  const poster = root.querySelector<HTMLImageElement>("[data-poster]")!;
  const video = root.querySelector<HTMLVideoElement>("[data-entrance]")!;
  const frame = video.parentElement!;
  const skip = root.querySelector<HTMLButtonElement>("[data-skip-intro]")!;
  const layers = [
    ...root.querySelectorAll<HTMLImageElement>("[data-layer] img"),
  ];

  let disposed = false,
    posterReady = false,
    layered = false;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const phone = matchMedia("(max-width:650px) and (orientation:portrait)");
  root.dataset.loaded = "false";
  const stage = root.querySelector<HTMLElement>("[data-hero-stage]")!;
  const header = document.querySelector("header")!;
  stage.inert = header.inert = true;
  let exitMotion: gsap.core.Timeline | undefined;
  const controller = new AbortController();
  const { signal } = controller;
  let watchdog = 0;
  let cleanupTimer = 0;
  let carry: gsap.core.Tween | undefined;
  let fade: gsap.core.Tween | undefined;
  const sessionKey = "innofusion:arrival";
  let visited = false;
  try {
    visited = sessionStorage.getItem(sessionKey) === "seen";
  } catch {
    // Private browsing can disable storage. Keep the skip control usable.
  }
  const atOpening = () =>
    (!location.hash || location.hash === "#home") &&
    !visited &&
    scrollY < 2 &&
    !reduced.matches;
  function releaseVideo() {
    if (video.hasAttribute("src")) {
      video.pause();
      video.removeAttribute("src");
      video.load();
    }
  }
  function unlock() {
    if (disposed || root.dataset.loaded === "true") return;
    const focusCue = document.activeElement === skip;
    root.dataset.loaded = "true";
    if (atOpening()) {
      try {
        sessionStorage.setItem(sessionKey, "seen");
      } catch {
        /* Storage is optional. */
      }
    }
    stage.inert = header.inert = false;
    // The sticky track already has its final geometry. A global refresh
    // here would synchronously measure every chapter on the first scroll.
    if (focusCue)
      stage
        .querySelector<HTMLAnchorElement>('a[href="#discovery"]')
        ?.focus({ preventScroll: true });
  }
  function finishEntrance() {
    gsap.ticker.remove(followFilm);
    clearTimeout(watchdog);
    root.removeAttribute("data-entering");
    video.pause();
    root.toggleAttribute("data-settled", true);
    // Let the compositor present the landscape before tearing down the decoder.
    cleanupTimer = window.setTimeout(releaseVideo, 600);
  }
  function dissolve(duration: number) {
    if (disposed || fade) return;
    unlock();
    if (reduced.matches || !root.hasAttribute("data-entering")) {
      finishEntrance();
      return;
    }
    fade = gsap.to(video, {
      opacity: 0,
      duration,
      ease: "sine.inOut",
      onComplete: finishEntrance,
    });
  }
  function reveal() {
    if (
      disposed ||
      (root.dataset.loaded === "true" && !root.hasAttribute("data-entering"))
    )
      return;
    exitMotion?.kill();
    dissolve(0.28);
  }
  function followFilm() {
    const remaining = video.duration - video.currentTime;
    if (!Number.isFinite(remaining)) return;
    // The video, still and parallax layers share the same moving camera.
    // Keep its small push going past the final frame, even at zero scroll.
    if (remaining <= 1.45 && !carry) {
      carry = gsap.to(frame, {
        "--carry": 1,
        duration: 1.55,
        ease: "sine.inOut",
      });
    }
    if (remaining <= 0.95) unlock();
    if (remaining <= 0.48) dissolve(0.48);
  }
  async function prepareEntrance() {
    if (!atOpening() || light) return;
    const url = await entranceSource(size, limited);
    if (
      disposed ||
      !atOpening() ||
      exitMotion ||
      root.dataset.loaded === "true"
    )
      return;
    video.muted = true;
    await new Promise<void>((resolve) => {
      const finish = () => resolve();
      video.addEventListener("canplay", finish, { once: true, signal });
      video.addEventListener("error", finish, { once: true, signal });
      video.src = url;
    });
  }
  function playEntrance() {
    if (!atOpening() || video.readyState < 2) return;
    root.dataset.entering = "true";
    if (Number.isFinite(video.duration))
      video.playbackRate = Math.min(
        2,
        Math.max(1, video.duration / entranceSeconds),
      );
    video.addEventListener("ended", reveal, { once: true, signal });
    video.addEventListener("error", reveal, { once: true, signal });
    // Always release the page even when a decoder stalls or autoplay is denied.
    watchdog = window.setTimeout(reveal, 10000);
    gsap.ticker.add(followFilm);
    video.play().catch(reveal);
  }
  document
    .querySelector(".skip")
    ?.addEventListener("click", reveal, { signal });
  skip.addEventListener("click", reveal, { signal });
  window.addEventListener(
    "keydown",
    (event) => {
      if (event.key === "Escape" && root.dataset.loaded !== "true") reveal();
    },
    { signal },
  );
  reduced.addEventListener(
    "change",
    () => {
      void prepareLandscape();
      if (!reduced.matches) return;
      reveal();
      carry?.kill();
      frame.style.removeProperty("--carry");
      if (root.hasAttribute("data-entering")) {
        fade?.kill();
        unlock();
        finishEntrance();
        video.style.removeProperty("opacity");
      }
    },
    { signal },
  );
  function part() {
    if (disposed || root.dataset.loaded === "true") return;
    if (!atOpening() || light) {
      reveal();
      return;
    }
    loader.dataset.exiting = "true";
    exitMotion = gsap.timeline({
      onComplete: () => {
        if (!root.hasAttribute("data-entering")) reveal();
      },
      defaults: { ease: "power2.inOut", force3D: true },
    });
    exitMotion
      .to(
        loader.querySelectorAll("[data-bat]"),
        {
          x: (_, el) => Number(el.dataset.bat) * innerWidth * 0.87,
          y: (i) => -innerHeight * (0.13 + (i % 4) * 0.085),
          rotation: (_, el) => Number(el.dataset.bat) * 25,
          scale: (i) => (i % 3 === 0 ? 1.7 : 0.72),
          duration: (i) => 0.76 + (i % 4) * 0.09,
          stagger: 0.032,
        },
        0,
      )
      .to(
        loader.querySelectorAll("[data-cloud]"),
        {
          x: (_, el) => Number(el.dataset.cloud) * innerWidth * 1.03,
          y: "-12vh",
          duration: 1.35,
        },
        0.12,
      )
      .call(playEntrance, [], 0.55)
      .to(loader, { autoAlpha: 0, duration: 0.76 }, 0.58);
  }
  const { light, limited } = quality();
  const displaySize = () =>
    heroSize(innerWidth, innerHeight, devicePixelRatio, phone.matches, limited);
  let size = displaySize();
  let generation = 0;

  // Prepare one registered scene, including the fallback for a failed plane.
  // No landscape requests or frame decodes are needed while scrolling.
  async function prepareLandscape() {
    const request = ++generation;
    size = displaySize();
    layered = false;
    root.dataset.quality = size;
    render();
    const load = async (image: HTMLImageElement, url: string) => {
      if (image.getAttribute("src") !== url) image.src = url;
      await image.decode();
    };
    const fallback = load(poster, heroFrame("183", size)).catch(() => {
      if (disposed || request !== generation) return;
      poster.parentElement?.querySelector("source")?.removeAttribute("srcset");
      return load(poster, heroFrame("183"));
    });
    const planes =
      light || reduced.matches
        ? []
        : layers.map((image) =>
            load(image, heroLayer(image.parentElement!.dataset.layer!, size)),
          );
    const ready = await Promise.allSettled([...planes, fallback]);
    if (disposed || request !== generation) return;
    posterReady = ready[planes.length].status === "fulfilled";
    root.toggleAttribute("data-no-poster", !posterReady);
    layered =
      planes.length > 0 &&
      ready
        .slice(0, planes.length)
        .every((result) => result.status === "fulfilled");
    render();
  }

  function preload(url: string) {
    const image = new Image();
    image.src = url;
    return image.decode();
  }

  const playhead = { progress: 0 };

  // The sticky stage supplies pinning. Every reveal shares this one playhead.
  function render() {
    const scene = heroScene(playhead.progress);
    const p = reduced.matches ? 1 : scene.reveal;
    const title = reduced.matches ? 1 : scene.title;
    const details = reduced.matches ? 1 : scene.details;
    const pan = reduced.matches ? 0 : scene.pan;
    const landscape = reduced.matches ? 1 : scene.landscape;
    const caption = reduced.matches ? 0 : scene.caption;
    const cue = 1 - range(p, 0.02, 0.15);
    const compose = reduced.matches ? 1 : scene.compose;
    const nav = reduced.matches ? 1 : scene.navigation;
    header.style.setProperty("--nav", String(nav));
    header.style.visibility = nav > 0 ? "visible" : "hidden";

    const depth = reduced.matches
      ? 0
      : compose * (limited ? 0.66 : 1) * (1 - range(pan, 0.2, 0.95));
    // Return to the intact painting while the layers converge, never while
    // the two castle silhouettes are still separated.
    const valley = range(pan, 0.75, 1);
    root.toggleAttribute(
      "data-warm",
      layered && !reduced.matches && landscape > 0,
    );
    const blend = !layered
      ? 0
      : !posterReady
        ? 1
        : range(compose, 0, 0.2) * (1 - valley);
    root.style.setProperty("--compose", String(compose));
    root.style.setProperty(
      "--approach",
      reduced.matches ? "0" : String(compose * (1 - pan)),
    );
    root.style.setProperty("--intro", String(title));
    header.toggleAttribute(
      "data-register",
      !reduced.matches && scene.pan > 0 && details === 0,
    );

    root.style.setProperty(
      "--rim",
      reduced.matches ? "0" : String(compose * (1 - scene.details)),
    );
    root.style.setProperty("--title-visible", title > 0 ? "visible" : "hidden");
    root.style.setProperty("--descent", String(pan));
    root.style.setProperty(
      "--title-position",
      reduced.matches ? "1" : String(scene.titlePosition),
    );
    root.style.setProperty("--landscape", String(landscape));
    root.style.setProperty("--beyond", String(caption));
    root.style.setProperty(
      "--cover",
      reduced.matches ? "0" : String(scene.cover),
    );
    root.style.setProperty("--fog", reduced.matches ? "0" : String(scene.fog));
    root.style.setProperty(
      "--warmth",
      reduced.matches ? "0" : String(scene.warmth),
    );
    root.toggleAttribute("data-beyond", caption > 0);
    root.style.setProperty(
      "--interior",
      reduced.matches ? "0" : String(scene.interior),
    );
    root.style.setProperty(
      "--push",
      reduced.matches ? "0" : String(scene.push),
    );
    frame.style.visibility = landscape > 0 ? "visible" : "hidden";
    root.style.setProperty("--details", String(details));
    root.style.setProperty(
      "--details-visible",
      details > 0 ? "visible" : "hidden",
    );
    root.style.setProperty("--cue", String(cue));
    root.style.setProperty("--cue-visible", cue > 0 ? "visible" : "hidden");
    root.style.setProperty("--blend", String(blend));
    root.style.setProperty("--moon", depth * (pan * 11 - 2.2) + "%");
    root.style.setProperty("--castle", -depth * 3.6 + "%");
    root.style.setProperty("--scale", String(1 + 0.02 * depth));
  }
  // Ease discrete wheel steps only during the camera move. Preserve native
  // scroll positions, anchor navigation and the timing of the later scenes.
  const easeReveal = gsap.quickTo(playhead, "progress", {
    duration: 0.12,
    ease: "power2.out",
    onUpdate: render,
  });
  function sync(trigger: ScrollTrigger) {
    easeReveal.tween.pause();
    playhead.progress = trigger.progress;
    render();
  }
  function scroll(trigger: ScrollTrigger) {
    const from = playhead.progress * heroLength;
    const to = trigger.progress * heroLength;
    if (
      reduced.matches ||
      Math.max(from, to) >= descentStart ||
      Math.min(from, to) >= revealLength
    ) {
      sync(trigger);
      return;
    }
    easeReveal(trigger.progress, playhead.progress);
  }
  const timeline = ScrollTrigger.create({
    trigger: root,
    start: "top top",
    end: () => "+=" + (root.offsetHeight - stage.offsetHeight),
    onUpdate: scroll,
    onRefresh: sync,
  });
  sync(timeline);
  const scenery = prepareLandscape();
  const tasks = [
    scenery,
    prepareEntrance(),
    document.fonts.load("16px Inter"),
    document.fonts.load("24px Cormorant"),
    preload("/assets/art/sky.webp"),
    preload("/assets/art/mist.svg"),
    root
      .querySelector<HTMLImageElement>("h1 img")!
      .decode()
      .catch(() => {
        if (!disposed)
          root.querySelector<HTMLImageElement>("h1 img")!.hidden = true;
      }),
  ];
  if (!atOpening() || light) reveal();
  let settled = 0;
  const ready = Promise.allSettled(
    tasks.map((task) =>
      task.finally(() => {
        if (disposed) return;
        const percent = Math.floor((++settled * 100) / tasks.length);
        progress.textContent = percent + "%";
        loader.style.setProperty("--ready", String(percent));
      }),
    ),
  );
  let deadline = 0;
  Promise.race([
    ready,
    new Promise<void>((resolve) => {
      deadline = window.setTimeout(resolve, 8000);
    }),
  ]).then(() => {
    clearTimeout(deadline);
    part();
  });
  function checkSize() {
    if (size !== displaySize()) void prepareLandscape();
  }
  window.addEventListener("resize", checkSize);
  reduced.addEventListener("change", render);
  return () => {
    disposed = true;
    clearTimeout(deadline);
    controller.abort();
    gsap.ticker.remove(followFilm);
    clearTimeout(watchdog);
    clearTimeout(cleanupTimer);
    carry?.kill();
    fade?.kill();
    easeReveal.tween.kill();
    frame.style.removeProperty("--carry");
    video.style.removeProperty("opacity");
    root.removeAttribute("data-entering");
    releaseVideo();
    exitMotion?.kill();

    stage.inert = header.inert = false;
    loader.removeAttribute("data-exiting");
    gsap.set([loader, ...loader.querySelectorAll("[data-bat], [data-cloud]")], {
      clearProps: "transform,opacity,visibility",
    });
    window.removeEventListener("resize", checkSize);
    reduced.removeEventListener("change", render);
    root.removeAttribute("data-beyond");
    root.removeAttribute("data-settled");
    root.removeAttribute("data-warm");
    frame.style.removeProperty("visibility");
    header.removeAttribute("data-register");
    header.style.removeProperty("--nav");
    header.style.removeProperty("visibility");
    timeline.kill();
  };
}
