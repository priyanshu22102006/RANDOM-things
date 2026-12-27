"use client";
import { useEffect, useRef } from "react";
import { Register, Wordmark } from "@/components/Common";
import { event } from "@/config/event";
import { heroTrack } from "@/animation/journey";
import { mountHero } from "@/animation/hero";
import { heroFrame } from "@/rendering/heroAssets";
import { SkyCourier } from "./SkyCourier";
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
        <div key={side} data-cloud={side} className={s.fog} aria-hidden="true">
          <div />
        </div>
      ))}
      {flock.map(([x, y, w, time, side], i) => (
        <div
          key={i}
          data-bat={side}
          className={s.flight}
          aria-hidden="true"
          style={{
            left: x + "%",
            top: y + "%",
            width: "min(" + w + "px," + w / 5.5 + "vw)",
            opacity: 0.6 + w / 320,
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
      <div className={s.seal}>
        <svg
          viewBox="0 0 100 100"
          fill="none"
          stroke="currentColor"
          aria-hidden="true"
        >
          <circle cx="50" cy="50" r="42" opacity=".25" />
          <path
            d="M50 2 98 50 50 98 2 50Z M16 16H84V84H16Z"
            opacity=".42"
            strokeWidth=".6"
          />
          <circle cx="50" cy="50" r="34" strokeDasharray="1 4" />
          <circle
            cx="50"
            cy="50"
            r="42"
            pathLength="100"
            strokeWidth="2"
            transform="rotate(-90 50 50)"
            strokeDasharray="100"
          />
          <path d="m50 15 3 9-3 4-3-4zm0 70 3-9-3-4-3 4z" fill="currentColor" />
        </svg>
        <span>0%</span>
      </div>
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
      <button type="button" className={s.skipIntro} data-skip-intro>
        Skip intro <span aria-hidden="true">→</span>
      </button>
      <div className={s.stage} data-hero-stage>
        <div className={s.sky} />
        <div className={s.frame}>
          <picture className={s.poster}>
            <source
              media="(max-width:650px) and (orientation:portrait)"
              srcSet={heroFrame("183", "portrait")}
            />
            <img
              data-poster
              src={heroFrame("183")}
              fetchPriority="high"
              alt=""
            />
          </picture>
          <video
            data-entrance
            muted
            playsInline
            preload="auto"
            aria-hidden="true"
          />
          <div className={s.composite} data-composite>
            {["plate", "moon", "castle"].map((name) => (
              <picture data-layer={name} key={name}>
                <img alt="" decoding="async" />
              </picture>
            ))}
          </div>
          <div className={s.haze} aria-hidden="true">
            <i />
            <i />
          </div>
        </div>
        <div className={s.shade} />
        <SkyCourier />
        <div className={s.pass} data-pass aria-hidden="true" />
        <div className={s.crossing} data-interior aria-hidden="true" />
        <h1 className="wordmark">
          <Wordmark priority />
        </h1>
        <div className={s.dust} aria-hidden="true">
          {Array.from({ length: 38 }, (_, i) => (
            <i
              key={i}
              style={{
                left: ((i * 61.8) % 100) + "%",
                top: ((i * i * 3.17) % 94) + "%",
                animationDelay: -i * 0.71 + "s",
              }}
            />
          ))}
        </div>
        <div className={s.invite}>
          <small>UEM Kolkata presents</small>
          <p>
            30-hour India’s premier{" "}
            <strong>Software + Hardware Hackathon</strong>{" "}
            <span>
              where brilliant minds come together to transform ambitious ideas
              into meaningful innovations.
            </span>
          </p>
          <Register />
          <a className="button" href="#about">
            Explore the event <b aria-hidden="true">→</b>
          </a>
        </div>
        <div className={s.meta}>
          <span>{event.date}</span>
          <span>New Town, Kolkata</span>
        </div>
        <div className={s.beyond} data-caption="beyond">
          Beyond the castle walls.
        </div>
        <a className={s.discover} href="#discovery">
          Scroll to discover <b aria-hidden="true">↓</b>
        </a>
      </div>
      <span id="discovery" className={s.anchor} />
    </section>
  );
}
