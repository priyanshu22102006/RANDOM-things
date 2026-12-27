"use client";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  activeId,
  activeIndex,
  lineFraction,
  milestones,
} from "@/config/timeline";
import { mountNavigation } from "./navigation";
import { mountDepth } from "./depth";
import { hallScene } from "./journey";
import { quality } from "@/rendering/quality";
import { mountBook } from "@/rendering/book";
import { opening, range } from "@/utilities/math";
export default function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const html = document.documentElement;
    const updateBudget = () => {
      html.dataset.tier = quality().tier;
    };
    updateBudget();
    window.addEventListener("resize", updateBudget);
    const removeNavigation = mountNavigation();
    const media = gsap.matchMedia();
    const scenes = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          entry.target.toggleAttribute("data-paused", !entry.isIntersecting);
          if (entry.isIntersecting) entry.target.setAttribute("data-near", "");
        }),
      { rootMargin: "180px" },
    );
    document
      .querySelectorAll("main > section,footer")
      .forEach((el) => scenes.observe(el));
    const active = activeIndex(milestones, activeId);
    const line = document.querySelector<HTMLElement>(".guide i")!;
    const items = document.querySelectorAll<HTMLElement>(".journey li");
    const guide = line.parentElement!;
    const route = guide.querySelector("path")!;
    const dots = guide.querySelectorAll<HTMLElement>("b");
    const length = route.getTotalLength();
    // Sample once in SVG units, avoiding layout reads on each scroll.
    const samples = Array.from({ length: 501 }, (_, i) =>
      route.getPointAtLength((i * length) / 500),
    );
    const fill = (p: number) => {
      // Draw the neutral guide and reveal each row as it reaches the marker.
      guide.style.setProperty("--draw", p * 100 + "%");
      guide.style.setProperty("--offset", String(1 - p));
      dots.forEach((dot, i) => {
        const point = samples[Math.max(0, Math.round(p * 500) - i * 5)];
        dot.style.left = point.x + "%";
        dot.style.top = point.y / Math.max(1, items.length) + "%";
      });
      const row = p * items.length;

      items.forEach((item, i) => {
        item.style.setProperty("--shown", String(range(row, i, i + 0.52)));
      });

      // Only the configured event can extend the gold stroke.
      const height = lineFraction(p, active, milestones.length) * 100 + "%";
      line.style.height = height;
      line.parentElement!.style.setProperty("--progress", height);
    };
    function registration(opacity: number) {
      const style = document.documentElement.style;
      style.setProperty("--hall-entry", String(opacity));
      style.setProperty("--hall-cta", opacity > 0 ? "visible" : "hidden");
    }
    media.add("(prefers-reduced-motion: reduce)", () => {
      fill(1);
      const update = (trigger: ScrollTrigger) => registration(trigger.progress);
      const boundary = ScrollTrigger.create({
        trigger: "#hall",
        start: "top top",
        end: "+=1",
        onRefresh: update,
        onUpdate: update,
      });
      update(boundary);
    });
    media.add("(prefers-reduced-motion: no-preference)", () => {
      function scrub(
        selector: string,
        render: (el: HTMLElement, p: number) => void,
        end: string | (() => string) = "bottom bottom",
      ) {
        const el = document.querySelector<HTMLElement>(selector)!;
        const update = (t: ScrollTrigger) => render(el, t.progress);
        const t = ScrollTrigger.create({
          trigger: el,
          start: "top top",
          end,
          onUpdate: update,
          onRefresh: update,
        });
        update(t);
      }
      const hall = document.querySelector<HTMLElement>("#hall")!;
      const book = mountBook(hall);
      const removeDepth = mountDepth();
      // Measure only on reflow. The text can travel without displacing the book.
      const reading = hall.querySelector<HTMLElement>(".reading")!;
      const article = reading.querySelector("article")!;
      const measureCopy = () => {
        const overflow = Math.max(
          0,
          article.offsetHeight - reading.clientHeight,
        );
        reading.style.setProperty("--overflow", overflow + "px");
        reading.toggleAttribute("data-paged", overflow > 0);
      };
      const reflow = new ResizeObserver(measureCopy);
      reflow.observe(article);
      reflow.observe(reading);
      measureCopy();
      const stage = hall.querySelector<HTMLElement>(".hallStage")!;
      scrub(
        "#hall",
        (el, p) => {
          const scene = hallScene(p);
          registration(scene.register);
          const style = el.style;
          style.setProperty("--page-glow", String(scene.pageGlow));
          style.setProperty("--book-light", String(scene.bookLight));
          style.setProperty("--release", String(scene.sparks));
          style.setProperty("--hall-exit", String(scene.exit));
          style.setProperty("--chapter", String(scene.chapter));
          style.setProperty("--heading", String(scene.heading));
          style.setProperty("--first", String(scene.first));
          style.setProperty("--second", String(scene.second));
          style.setProperty("--pan", String(scene.pan));
          style.setProperty("--imagination", String(scene.imagination));
          el.toggleAttribute("data-reading", scene.second > 0);
          el.toggleAttribute("data-lit", scene.hall > 0);
          el.toggleAttribute("data-chapter", scene.chapter > 0);
          el.toggleAttribute("data-next", scene.imagination > 0);
          book.seek(scene.book);
        },
        () => "+=" + (hall.offsetHeight - stage.offsetHeight),
      );
      scrub("#grounds", (el, p) => {
        const amount = innerHeight <= 500 ? 1 : opening(p);
        const v = amount * amount * (3 - 2 * amount);
        el.style.setProperty("--print", String(range(v, 0.72, 1)));
        el.style.setProperty("--unroll", String(v));
        el.style.setProperty("--edge", 46 * (1 - v) + "%");
        // The paper clip limits the link to the exposed portion of the map.
        el.dataset.open = String(v > 0.68);
      });
      const t = ScrollTrigger.create({
        trigger: ".journey",
        start: "top 85%",
        end: "bottom 45%",
        onUpdate: (t) => fill(t.progress),
        onRefresh: (t) => fill(t.progress),
      });
      fill(t.progress);
      gsap.utils.toArray<HTMLElement>(".reveal").forEach((el, i) =>
        gsap.from(el, {
          y: el.classList.contains("treasure") ? 24 : 12,
          rotationY: el.classList.contains("treasure") ? 0 : -12,
          opacity: 0,
          duration: 0.68,
          delay: (i % 3) * 0.07,
          scrollTrigger: {
            trigger: el,
            start: "top 98%",
            toggleActions: "play none none reverse",
          },
        }),
      );
      return () => {
        removeDepth();
        reflow.disconnect();
        reading.style.removeProperty("--overflow");
        reading.removeAttribute("data-paged");
        book.destroy();
        const grounds = document.querySelector<HTMLElement>("#grounds")!;
        grounds.style.removeProperty("--unroll");
        grounds.style.removeProperty("--edge");
        grounds.style.removeProperty("--print");
        delete grounds.dataset.open;
        hall.removeAttribute("data-reading");
        hall.removeAttribute("data-lit");
        hall.removeAttribute("data-chapter");
        hall.removeAttribute("data-next");
        for (const key of [
          "--release",
          "--page-glow",
          "--book-light",
          "--hall-exit",
          "--chapter",
          "--imagination",
          "--heading",
          "--first",
          "--second",
          "--pan",
        ])
          hall.style.removeProperty(key);
      };
    });
    // Only variable heights upstream of the map affect the scrub distances.
    const resize = new ResizeObserver(() => ScrollTrigger.refresh(true));
    for (const id of ["tracks", "prizes"])
      resize.observe(document.getElementById(id)!);
    return () => {
      resize.disconnect();
      window.removeEventListener("resize", updateBudget);
      delete html.dataset.tier;
      removeNavigation();
      scenes.disconnect();
      media.revert();
      document.documentElement.style.removeProperty("--hall-entry");
      document.documentElement.style.removeProperty("--hall-cta");
    };
  }, []);
  return null;
}
