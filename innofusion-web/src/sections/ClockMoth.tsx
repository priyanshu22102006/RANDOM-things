import s from "./clockMoth.module.css";

// Both pairs of wings hinge around the thorax. The hindwings follow the
// forewings with a slight delay. The dial is decorative, not a countdown.
export function ClockMoth() {
  return (
    <span aria-hidden="true" className={s.moth}>
      <svg viewBox="0 0 240 150" fill="none" stroke="#f1c47d" strokeWidth="2">
        <defs>
          <linearGradient id="mothGlass" x1=".1" y1=".1" x2="1" y2=".8">
            <stop stopColor="#fff5bf" />
            <stop offset=".2" stopColor="#ab96ef" />
            <stop offset=".5" stopColor="#4b4c88" />
            <stop offset="1" stopColor="#1b1532" />
          </linearGradient>
          <radialGradient id="mothDial">
            <stop stopColor="#806696" />
            <stop offset=".84" stopColor="#21173c" />
            <stop offset="1" stopColor="#836552" />
          </radialGradient>
        </defs>
        {[false, true].map((mirror) => (
          <g
            key={String(mirror)}
            transform={mirror ? "translate(240 0) scale(-1 1)" : undefined}
          >
            <path d="M120 54Q118 27 94 20Q86 17 89 26" />
            <g className={s.lower}>
              <path
                d="M115 72Q78 67 47 79Q30 114 69 108Q80 105 71 137Q110 114 115 72Z"
                fill="url(#mothGlass)"
              />
              <path d="M76 123Q93 96 111 76L55 104M48 97L100 80" />
              <circle cx="73" cy="94" r="8" fill="#231638" />
              <circle cx="73" cy="94" r="3" fill="#ffe69d" />
            </g>
            <g className={s.upper}>
              <path
                d="M113 72C91 33 56 24 6 14Q13 34 24 44L18 45Q34 74 60 77L52 81Q82 92 113 72Z"
                fill="url(#mothGlass)"
                strokeWidth="3"
              />
              <path d="M11 17Q69 61 107 72Q69 26 11 17ZM23 47Q43 61 64 55M54 73Q79 80 95 68M59 42L45 29" />
              <path d="M30 24 37 31 27 28Z" fill="#ffedaf" />
              <circle cx="48" cy="50" r="9" fill="#211e4c" />
              <circle cx="48" cy="50" r="4" fill="#fff8c5" />
            </g>
          </g>
        ))}
        <path d="M120 115Q98 76 120 41Q142 76 120 115Z" fill="#8d5b33" />
        <circle cx="120" cy="50" r="8" fill="#fff5ba" />
        <circle cx="120" cy="75" r="21" strokeWidth="4" fill="url(#mothDial)" />
        <circle
          cx="120"
          cy="75"
          r="16"
          strokeDasharray="1.5 6.88"
          strokeWidth="4"
        />
        <path d="M120 75 112 68" strokeWidth="3" />
        <path className={s.hand} d="M120 78V61" stroke="#fff6d8" />
        <circle cx="120" cy="75" r="2" fill="#fff4da" />
      </svg>
    </span>
  );
}
