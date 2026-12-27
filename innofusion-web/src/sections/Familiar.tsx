import type { CSSProperties } from "react";
import s from "./familiar.module.css";

// The SVG uses the same coordinate space as each transparent portrait. The
// eyelids, light sources and trails can move without distorting the artwork.
export const guardians = [
  { kind: "owl", name: "Astral Owl", gem: [140, 82], light: "#ce9fff" },
  { kind: "dragon", name: "Vault Dragon", gem: [110, 328], light: "#6affe7" },
  { kind: "fox", name: "Quill Fox", gem: [171, 204], light: "#83acff" },
  { kind: "stag", name: "Crystal Stag", gem: [109, 381], light: "#a6ecff" },
  {
    kind: "alchemist",
    name: "Orchid Alchemist",
    gem: [114, 289],
    light: "#ff8fca",
  },
  { kind: "phoenix", name: "Dawn Phoenix", gem: [183, 282], light: "#ff9e4c" },
] as const;

type Species = (typeof guardians)[number]["kind"];
const lids: Record<Species, string> = {
  owl: "M113 99 Q125 98 131 113 Q122 126 113 99 M164 99 Q181 88 204 97 Q189 130 164 111Z",
  dragon: "M74 130Q84 119 100 119Q90 143 74 130Z",
  fox: "M138 90Q151 81 164 87Q146 104 138 90Z",
  stag: "M134 183Q145 175 157 181 Q144 192 134 183Z",
  alchemist:
    "M161 191Q167 176 175 195Q169 211 161 191M190 192Q204 177 213 191Q203 210 190 192Z",
  phoenix: "M75 208Q85 199 96 205Q83 215 75 208Z",
};

function Magic({ kind }: { kind: Species }) {
  switch (kind) {
    case "owl":
      return (
        <g className={s.constellation}>
          <path
            d="M224 225 248 263 298 243 332 284 354 347"
            stroke="currentColor"
            strokeWidth="2"
          />
          {[
            [224, 225],
            [248, 263],
            [298, 243],
            [332, 284],
            [354, 347],
          ].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r="5" fill="#fff5db" />
          ))}
        </g>
      );
    case "dragon":
      return (
        <g className={s.breath}>
          <path
            fill="#ef7038"
            d="M43 174C-11 181 -32 247 -110 212Q-82 211 -67 203Q-119 202 -154 174C-86 191 -54 144 -9 173Q-23 158 -48 156Q-10 146 43 174Z"
          />
          <path
            fill="#ffe59a"
            d="M43 174Q-6 184 -32 174Q-12 187 -2 184Q-42 214 -85 191Q-63 193 -49 189L-72 182Q-53 182 -34 172Q-8 166 43 174Z"
          />
        </g>
      );
    case "fox":
      return (
        <path
          className={s.script}
          d="M276 214Q314 167 353 193C390 210 354 246 321 216C299 190 370 184 391 248Q397 266 430 282"
          stroke="#ffe4ab"
          strokeWidth="4"
          strokeLinecap="round"
          pathLength="1"
        />
      );
    case "stag":
      return (
        <g className={s.crystal}>
          {[
            [97, 80],
            [136, 49],
            [220, 39],
            [269, 23],
            [314, 67],
            [359, 32],
            [405, 61],
            [411, 133],
          ].map(([x, y], i) => (
            <path
              key={x}
              style={{ animationDelay: i * -0.52 + "s" }}
              transform={`translate(${x} ${y})`}
              fill="white"
              d="M0 -21 3 -3 15 0 3 3 0 21 -3 3 -15 0 -3 -3Z"
            />
          ))}
        </g>
      );
    case "alchemist":
      return (
        <g className={s.bubbles} stroke="currentColor" strokeWidth="3">
          {[6, 11, 5, 9, 4, 8].map((r, i) => (
            <circle
              key={r}
              cx={115 - i * 6}
              cy={238 + i * 4}
              r={r}
              style={{ animationDelay: -i * 0.5 + "s" }}
            />
          ))}
        </g>
      );
    case "phoenix":
      return (
        <g className={s.embers} fill="#ffed9c">
          {Array.from({ length: 14 }, (_, i) => (
            <circle
              key={i}
              cx={255 + ((i * 47) % 185)}
              cy={360 + ((i * 37) % 126)}
              r={2 + (i % 4)}
              style={{ animationDelay: -i * 0.21 + "s" }}
            />
          ))}
        </g>
      );
  }
}

export function Familiar({
  kind,
  placement,
}: {
  kind: Species;
  placement: "track" | "vault" | "library" | "archive";
}) {
  const {
    gem: [x, y],
    light,
  } = guardians.find((g) => g.kind === kind)!;
  const height = ["owl", "dragon", "fox"].includes(kind) ? 462 : 546;
  return (
    <span
      className={`${s.familiar} ${s[placement]}`}
      data-familiar={kind}
      aria-hidden="true"
      style={
        {
          "--light": light,
          "--portrait": `url(/assets/familiars/${kind}.webp)`,
          aspectRatio: `512 / ${height}`,
        } as CSSProperties
      }
    >
      <span className={s.figure}>
        <svg viewBox={`0 0 512 ${height}`} fill="none">
          <path className={s.lids} d={lids[kind]} fill="#332036" />
          <Magic kind={kind} />
          <g transform={`translate(${x} ${y})`}>
            <path
              className={s.flare}
              d="M0 -44 5 -6 38 0 5 6 0 44 -5 6 -38 0 -5 -6Z"
              fill="#fffde4"
            />
          </g>
        </svg>
      </span>
    </span>
  );
}
