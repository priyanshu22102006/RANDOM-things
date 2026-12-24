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
import { hallScene } from "./journey";
import { mountBook } from "@/rendering/book";
import { opening, range } from "@/utilities/math";
export default function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    const active = activeIndex(milestones, activeId);
    const line = document.querySelector<HTMLElement>(".guide i")!;
    const items = document.querySelectorAll<HTMLElement>(".journey li");
    const notice = document.querySelector<HTMLElement>("#timeline .notice");
    const fill = (p: number) => {
      // Draw the neutral guide and reveal each row as it reaches the marker.
      line.parentElement!.style.setProperty("--draw", p * 100 + "%");
      const row = p * items.length;
      if (notice) notice.style.opacity = String(range(row, 0, 0.45));
      items.forEach((item, i) => {
        item.style.setProperty("--shown", String(range(row, i + 0.1, i + 0.9)));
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
      const stage = hall.querySelector<HTMLElement>(".hallStage")!;
      scrub(
        "#hall",
        (el, p) => {
          const scene = hallScene(p);
          registration(scene.register);
          const style = el.style;
          style.setProperty("--lit", String(scene.hall));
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
        const v = opening(p);
        el.style.setProperty("--edge", 46 * (1 - v) + "%");
        // The paper clip limits the link to the exposed portion of the map.
        el.dataset.open = String(v > 0);
      });
      const t = ScrollTrigger.create({
        trigger: ".journey",
        start: "top 85%",
        end: "bottom 70%",
        onUpdate: (t) => fill(t.progress),
        onRefresh: (t) => fill(t.progress),
      });
      fill(t.progress);
      gsap.utils.toArray<HTMLElement>(".reveal").forEach((el, i) =>
        gsap.from(el, {
          y: 38,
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
        book.destroy();
        hall.removeAttribute("data-reading");
        hall.removeAttribute("data-lit");
        hall.removeAttribute("data-chapter");
        hall.removeAttribute("data-next");
        for (const key of [
          "--lit",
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
    // A refresh during native smooth navigation can stop the browser mid-scroll.
    // Rewards are the only variable-height controls above a scrubbed scene.
    let last = document.querySelector("#prizes")!.clientHeight;
    const observer = new ResizeObserver(([entry]) => {
      const height = entry.target.clientHeight;
      if (last !== height) {
        last = height;
        ScrollTrigger.refresh(true);
      }
    });
    observer.observe(document.querySelector("#prizes")!);
    return () => {
      observer.disconnect();
      media.revert();
      document.documentElement.style.removeProperty("--hall-entry");
      document.documentElement.style.removeProperty("--hall-cta");
    };
  }, []);
  return null;
}
