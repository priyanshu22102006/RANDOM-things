"use client";
import { useEffect, useRef } from "react";
import { Register } from "@/components/Common";
import { event } from "@/config/event";
import { heroTrack } from "@/animation/journey";
import { mountHero } from "@/animation/hero";
import { heroFrame, heroLayer } from "@/rendering/heroAssets";
import s from "./hero.module.css";
// Horizontal origin, altitude, wingspan, flight period and direction.
const flock = [
  [12, 46, 46, 7, -1],
  [26, 32, 88, 6, -1],
  [32, 61, 53, 9, 1],
  [42, 40, 36, 10, -1],
  [47, 54, 122, 5, -1],
  [57, 29, 54, 8, 1],
  [65, 48, 74, 6, 1],
  [73, 65, 38, 9, -1],
  [84, 37, 110, 5, 1],
  [91, 55, 44, 7, 1],
];
function Loader() {
  return (
    <div id="loader" className={s.loader} role="status">
      {[-1, 1].map((side) => (
        <div key={side} data-part={side} className={s.fog} aria-hidden="true">
          <div />
        </div>
      ))}
      {flock.map(([x, y, w, time, side], i) => (
        <div
          key={i}
          data-part={side}
          className={s.flight}
          aria-hidden="true"
          style={{
            left: x + "%",
            top: y + "%",
            width: "min(" + w + "px," + w / 7 + "vw)",
            opacity: 0.45 + w / 240,
          }}
        >
          <svg
            viewBox="0 0 200 90"
            style={{
              animationDuration: time + "s",
              animationDelay: -i * 0.47 + "s",
              animationDirection:
                side === 1 ? "alternate" : "alternate-reverse",
            }}
          >
            {[false, true].map((mirror) => (
              <g
                key={String(mirror)}
                transform={mirror ? "translate(200 0) scale(-1 1)" : undefined}
              >
                <path
                  style={{
                    animationDuration: 0.13 + time * 0.013 + "s",
                    animationDelay: -i * 0.09 + "s",
                  }}
                  d="M98 46Q50 -2 0 14Q28 18 32 48Q51 33 63 62Q76 44 97 72Z"
                />
              </g>
            ))}
            <path d="M89 22L97 31H103L111 22L109 40Q118 56 100 80Q82 56 91 40Z" />
          </svg>
        </div>
      ))}
      <span>0%</span>
    </div>
  );
}
export default function Hero() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => mountHero(root.current!), []);
  return (
    <section
      ref={root}
      id="home"
      style={heroTrack}
      className={s.hero}
      data-loaded="false"
    >
      <Loader />
      <div className={s.stage}>
        <div className={s.sky} />
        <div className={s.frame}>
          <img data-poster src={heroFrame("001")} fetchPriority="high" alt="" />
          <canvas aria-hidden="true" />
          <div className={s.composite} data-composite>
            {["plate", "moon", "castle"].map((name) => (
              <picture data-layer={name} key={name}>
                <source
                  media="(max-width: 650px) and (orientation:portrait)"
                  srcSet={heroLayer(name, true)}
                />
                <img alt="" src={heroLayer(name)} fetchPriority="low" />
              </picture>
            ))}
          </div>
          <img
            className={s.valley}
            src="/assets/hero/valley.png"
            alt=""
            fetchPriority="low"
          />
        </div>
        <div className={s.shade} />
        <h1>
          <img
            src="/assets/typography/innofusion.webp"
            alt="InnoFusion 4.0"
            fetchPriority="high"
          />
        </h1>
        <div className={s.dust} />
        <div className={s.invite}>
          <p>
            30-hour India’s premier Software + Hardware Hackathon where
            brilliant minds come together to transform ambitious ideas into
            meaningful innovations.
          </p>
          <Register />
          <a className="button" href="#about">
            Explore the experience <b>→</b>
          </a>
        </div>
        <div className={s.meta}>
          <strong>Clash with Codes, Conquer with Vision!~</strong>
          <div>{event.date}</div>
          <small>
            One extraordinary world. <span>Kolkata, India</span>
          </small>
        </div>
        <div className={s.beyond} data-caption="beyond">
          Beyond the castle walls.
        </div>
        <a className={s.discover} href="#discovery">
          Scroll to Discover <b aria-hidden="true">↓</b>
        </a>
      </div>
      <span id="discovery" className={s.anchor} />
    </section>
  );
}
