import s from "./skyCourier.module.css";

// Original silhouette. The lantern pivots from the nib and the cloak from the
// shoulder, separately from the quill's scroll-driven flight.
export function SkyCourier() {
  return (
    <div className={s.flight} aria-hidden="true">
      <svg viewBox="0 0 264 164" fill="none" className={s.rider}>
        <defs>
          <linearGradient id="brass" x2="0.4" y2="1">
            <stop stopColor="#fff3c8" />
            <stop offset=".4" stopColor="#ae692c" />
            <stop offset=".65" stopColor="#ffdd91" />
            <stop offset="1" stopColor="#603b2b" />
          </linearGradient>
          <linearGradient id="mantle" x1="0" y1="0" x2=".7" y2="1">
            <stop stopColor="#8ab9bb" />
            <stop offset=".18" stopColor="#235168" />
            <stop offset=".51" stopColor="#112036" />
            <stop offset="1" stopColor="#090814" />
          </linearGradient>
          <radialGradient id="ember">
            <stop stopColor="#ffefb9" />
            <stop offset=".16" stopColor="#ffbf53" stopOpacity=".8" />
            <stop offset=".55" stopColor="#fe982f" stopOpacity=".18" />
            <stop offset="1" stopColor="#ffa141" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="inkTrail">
            <stop stopColor="#ffdd94" />
            <stop offset="1" stopColor="#ffd691" stopOpacity="0" />
          </linearGradient>
        </defs>
        <g>
          <path
            d="M208 76 Q270 59 314 77 T411 71 M194 85 Q253 65 302 80 T382 82"
            stroke="url(#inkTrail)"
          />
          {Array.from({ length: 19 }, (_, i) => (
            <circle
              key={i}
              cx={217 + i * 8}
              cy={72 + ((i * 37) % 25) - 10}
              r={i % 4 ? 1.1 : 2}
              fill="#ffdc93"
              className={s.spark}
              style={{ animationDelay: -i * 0.37 + "s" }}
            />
          ))}
        </g>

        {/* Engraved nib, hand grip and split vanes */}
        <path
          fill="url(#brass)"
          d="M14 115 36 102 50 105 188 79 190 83 51 109 40 117Z"
        />
        <path d="M15 115 35 110" stroke="#311e20" strokeWidth="1.6" />
        <circle cx="36" cy="110" r="2.5" fill="#301820" />
        <path
          d="M153 90Q175 58 196 59L189 67Q203 57 218 58L214 63Q227 57 250 60L224 78 209 79 215 82Q204 88 187 87L193 90Q171 95 153 90Z"
          fill="url(#brass)"
        />
        <path d="M146 90Q209 73 244 62" stroke="#563029" strokeWidth="2" />
        <path
          d="M48 104 50 111M52 103 54 110M56 103 58 109"
          stroke="#50322e"
          strokeWidth="2"
        />
        <g className={s.lamp}>
          <path
            d="M57 106 57 118 49 125 52 141 57 145 62 141 65 125 57 118"
            stroke="url(#brass)"
            strokeWidth="2"
            fill="#34222a"
          />
          <circle
            cx="57"
            cy="133"
            r="42"
            fill="url(#ember)"
            className={s.glow}
          />
          <path d="M51 126H63L60 140H54Z" fill="#fff7bc" />
          <path d="M57 126V140" stroke="#bf742c" />
        </g>

        {/* Bent knee and boot in front of the shaft */}
        <path
          d="M122 77 144 87Q136 102 114 101L110 125 118 132 96 134 99 126 96 96Z"
          fill="#0a0815"
        />
        <path
          d="M98 117 112 116M99 121 111 120"
          stroke="url(#brass)"
          strokeWidth="2"
        />
        <path d="M99 94 112 89 110 98 104 119 101 108Z" fill="#372643" />
        <g className={s.cloak}>
          <path
            d="M101 52C136 29 151 66 194 36Q181 52 167 55Q183 58 207 46C191 65 166 70 149 66Q165 84 187 79Q168 101 122 95L100 74Z"
            fill="url(#mantle)"
            stroke="#100d23"
          />
          <path
            d="M109 48C133 37 161 66 194 36M124 52Q165 61 178 55M125 90Q154 99 175 86"
            stroke="url(#brass)"
            strokeWidth="1.3"
          />
          <path
            d="M117 55Q141 76 174 76Q146 85 124 69Z"
            fill="#426284"
            opacity=".55"
          />
        </g>
        <path
          d="M93 39 90 49 86 55 91 56 93 62 99 61 100 68 115 52 109 36Z"
          fill="#191121"
        />
        <path
          d="M90 49 86 55 91 56 93 62 99 61"
          stroke="#f3b36c"
          strokeWidth="1.5"
        />
        <path
          d="M95 64 112 48Q133 62 149 94L138 92 151 105Q129 103 111 86L105 75 87 101 70 101 76 94Z"
          fill="url(#mantle)"
          stroke="#0d0a1d"
          strokeWidth="2"
        />
        <path
          d="M79 89 92 97M83 85 95 92M96 63Q109 58 115 48"
          stroke="url(#brass)"
          strokeWidth="3"
        />
        <path
          d="M89 38C100 32 98 11 117 8Q132 5 146 17Q125 11 122 25L124 38Q142 44 150 36Q145 54 105 45Q81 39 60 51Q66 40 89 38Z"
          fill="url(#mantle)"
          stroke="#151124"
          strokeWidth="2"
        />
        <path
          d="M61 49Q77 35 112 42M90 37Q99 34 105 16Q116 1 141 14"
          stroke="#fce0ac"
          strokeWidth="1.3"
        />
        <path d="M92 34Q109 30 123 35" stroke="url(#brass)" strokeWidth="4" />
        <path d="M106 26 110 33 106 39 102 33Z" fill="#fff0ba" />
      </svg>
    </div>
  );
}
