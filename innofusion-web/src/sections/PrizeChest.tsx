import type { CSSProperties } from "react";
import { Familiar } from "./Familiar";
import styles from "./prizeChest.module.css";

// Coordinates trace the original three pieces of artwork on a 640-unit square.
// The signed depth runs from the rear hinge to the near corner of the lid.
const chests = [
  {
    hinge: 88,
    seam: 296,
    depth: 137,
    width: 327,
    metal: "#eaba70",
    gem: "#ffb14a",
    base: "M88 295H552V457L225 478 89 455Z",
    side: "M88 297C90 224 122 164 157 164S222 229 225 297Z",
    top: "M157 164L177 164 241 170 314 172Q321 160 335 172L470 179Q540 181 552 297H224C221 226 195 166 157 164Z",
  },
  {
    hinge: 69,
    seam: 298,
    depth: 110,
    width: 393,
    metal: "#ede3ff",
    gem: "#d095ff",
    base: "M69 295H572L571 472 180 500 70 467Z",
    side: "M69 299Q79 172 121 173Q167 171 180 301Z",
    top: "M120 173Q144 165 167 178L201 179 321 176 443 187 481 183Q548 186 572 298L178 301Q167 171 120 173Z",
  },
  {
    hinge: 555,
    seam: 323,
    depth: -99,
    width: 361,
    metal: "#d69461",
    gem: "#ff8852",
    base: "M96 320L456 330 555 316 555 455 455 500 97 469Z",
    side: "M456 332Q463 210 507 205Q547 203 555 317Z",
    top: "M96 321Q94 265 139 219Q152 209 171 206L210 210 322 203 385 208 420 205 467 209 507 205Q462 211 455 332Z",
  },
];

export function PrizeChest({ index }: { index: number }) {
  const { hinge, seam, depth, width, metal, gem, base, side, top } =
    chests[index];
  const front = hinge + depth;
  const left = Math.min(hinge, hinge + Math.sign(depth) * width);
  const id = "prize-" + index;
  const paint = (name: string) => `url(#${id}-${name})`;
  const vars = {
    "--hinge": hinge + "px",
    "--seam": seam + "px",
    "--depth": depth,
    "--front": front + "px",
  } as CSSProperties;

  return (
    <span className="chest" aria-hidden="true">
      <svg viewBox="0 0 640 528" className={styles.box} style={vars}>
        <defs>
          <image
            id={id}
            href={`/assets/art/chest${index}Closed.webp`}
            width="640"
            height="640"
          />
          <clipPath id={id + "-base"}>
            <path d={base} />
          </clipPath>
          <clipPath id={id + "-side"}>
            <path d={side} />
          </clipPath>
          <clipPath id={id + "-top"}>
            <path d={top} />
          </clipPath>
          <clipPath id={id + "-opening"}>
            <rect x="0" y="-120" width="640" height={seam + 128} />
          </clipPath>
          <linearGradient id={id + "-rim"} x2="0" y2="1">
            <stop stopColor={metal} />
            <stop offset=".09" stopColor="#433129" />
            <stop offset=".48" stopColor={metal} />
            <stop offset="1" stopColor="#5a3517" />
          </linearGradient>
          <radialGradient id={id + "-light"}>
            <stop stopColor="#fffddd" />
            <stop offset=".21" stopColor={gem} stopOpacity=".66" />
            <stop offset=".55" stopColor={gem} stopOpacity=".19" />
            <stop offset="1" stopColor={gem} stopOpacity="0" />
          </radialGradient>
        </defs>
        <g className={styles.side} clipPath={paint("side")}>
          <use href={"#" + id} />
        </g>
        <g className={styles.lid} clipPath={paint("top")}>
          <use href={"#" + id} />
        </g>
        <g className={styles.inside}>
          <rect
            x={left}
            y={seam - 180}
            width={width}
            height="181"
            fill={paint("rim")}
          />
          <image
            href="/assets/art/leather.webp"
            x={left + 7}
            y={seam - 173}
            width={width - 14}
            height="173"
            preserveAspectRatio="none"
          />
          <rect
            x={left + 11}
            y={seam - 169}
            width={width - 22}
            height="169"
            stroke={metal}
            strokeWidth="2"
            fill="#0f06155e"
          />
          {[left + 24, left + width - 24].map((x) => (
            <g key={x}>
              <rect
                x={x}
                y={seam - 166}
                width="10"
                height="166"
                fill={paint("rim")}
              />
              {[18, 122].map((y) => (
                <circle
                  key={y}
                  cx={x + 5}
                  cy={seam - y}
                  r="4"
                  stroke="#382010"
                  fill={metal}
                />
              ))}
            </g>
          ))}
        </g>
        <g className={styles.light} clipPath={paint("opening")}>
          <ellipse
            cx="320"
            cy={seam - 6}
            rx="224"
            ry="212"
            fill={paint("light")}
          />
          <ellipse
            cx="320"
            cy={seam - 24}
            rx="65"
            ry="300"
            fill={paint("light")}
          />
          <ellipse
            cx="320"
            cy={seam - 3}
            rx="232"
            ry="32"
            fill={paint("light")}
          />
          {Array.from({ length: 24 }, (_, i) => (
            <circle
              key={i}
              cx={205 + ((i * 71) % 219)}
              cy={seam - 8 - ((i * 53) % 144)}
              r={1.2 + (i % 3)}
              fill="#fff9c7"
              style={{ animationDelay: -i * 0.37 + "s" }}
            />
          ))}
        </g>
        <use href={"#" + id} clipPath={paint("base")} />
        <circle
          className={styles.lock}
          cx={left + width / 2}
          cy={seam + 20}
          r="48"
          fill={paint("light")}
        />
      </svg>
      {index === 0 && <Familiar kind="dragon" placement="vault" />}
    </span>
  );
}
