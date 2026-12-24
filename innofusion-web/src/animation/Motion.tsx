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
    media.add("(prefers-reduced-motion: reduce)", () => {
      fill(1);
    });
    media.add("(prefers-reduced-motion: no-preference)", () => {
      function scrub(
        selector: string,
        render: (el: HTMLElement, p: number) => void,
      ) {
        const el = document.querySelector<HTMLElement>(selector)!;
        const update = (t: ScrollTrigger) => render(el, t.progress);
        const t = ScrollTrigger.create({
          trigger: el,
          start: "top top",
          end: "bottom bottom",
          onUpdate: update,
          onRefresh: update,
        });
        update(t);
      }
      scrub("#hall", (el, p) => {
        el.toggleAttribute("data-reading", p > 0.3);
        const entry = range(p, 0, 0.16);
        document.documentElement.style.setProperty(
          "--hall-entry",
          String(entry),
        );
        document.documentElement.style.setProperty(
          "--hall-cta",
          entry > 0 ? "visible" : "hidden",
        );
        el.style.setProperty("--lit", String(range(p, 0.16, 0.28)));
        el.style.setProperty("--read", String(range(p, 0.28, 0.53)));
        for (let i = 0; i < 4; i++)
          el.style.setProperty(
            "--turn" + i,
            -179 * range(p, 0.24 + 0.07 * i, 0.54 + i * 0.09) + "deg",
          );
      });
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
