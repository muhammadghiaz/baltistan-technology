/**
 * Crisp, colourful SVG backgrounds for the service cards (no blur).
 * To use real photographs instead, drop files named <slug>.jpg/.webp into /public/images.
 */
export function Scene({ slug }: { slug: string }) {
  const id = `g-${slug}`;
  const svg = {
    viewBox: "0 0 400 260",
    preserveAspectRatio: "xMidYMid slice" as const,
    className: "absolute inset-0 h-full w-full",
    "aria-hidden": true as const,
  };
  const grad = (a: string, b: string, c?: string) => (
    <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor={a} />
      {c && <stop offset=".55" stopColor={c} />}
      <stop offset="1" stopColor={b} />
    </linearGradient>
  );

  switch (slug) {
    case "business-solutions": // vivid teal -> blue, rising bars + circles
      return (
        <svg {...svg}>
          <defs>{grad("#00c2c7", "#0a4fc4", "#0891d1")}</defs>
          <rect width="400" height="260" fill={`url(#${id})`} />
          <circle cx="345" cy="45" r="70" fill="#fff" opacity=".12" />
          <circle cx="60" cy="230" r="90" fill="#fff" opacity=".10" />
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x={230 + i * 32} y={210 - (i + 1) * 28} width="22" height={(i + 1) * 28 + 50} rx="4" fill="#fff" opacity={0.14 + i * 0.05} />
          ))}
          <path d="M20 200 90 160 150 175 230 110 300 120 380 50" fill="none" stroke="#ffe27a" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" opacity=".9" />
        </svg>
      );
    case "it-software": // electric indigo, code lines
      return (
        <svg {...svg}>
          <defs>{grad("#6a3df0", "#0b2a6b", "#3b56e8")}</defs>
          <rect width="400" height="260" fill={`url(#${id})`} />
          {Array.from({ length: 11 }).map((_, i) => {
            const w = [150, 90, 190, 70, 130, 110, 170, 80, 140, 100, 160][i];
            const x = 24 + (i % 4 === 1 ? 26 : i % 4 === 2 ? 52 : 0);
            const c = ["#7df9ff", "#ffd166", "#ff7eb6", "#b8ff9c"][i % 4];
            return <rect key={i} x={x} y={26 + i * 20} width={w} height="7" rx="3.5" fill={c} opacity=".75" />;
          })}
          <circle cx="360" cy="40" r="60" fill="#7df9ff" opacity=".14" />
        </svg>
      );
    case "ai-automation": // magenta -> violet circuit
      return (
        <svg {...svg}>
          <defs>{grad("#ff3d9a", "#3b1fb8", "#9b2fe0")}</defs>
          <rect width="400" height="260" fill={`url(#${id})`} />
          <g stroke="#fff" strokeWidth="2" opacity=".5" fill="none">
            <path d="M0 60h90l30 30h70M0 130h60l25-25h60M0 200h110l30-40h60M400 50h-100l-30 30h-60M400 140h-80l-30 30h-70M400 215h-120l-25-35h-40" />
          </g>
          <g fill="#ffe27a">
            {[[90, 60], [120, 90], [190, 90], [60, 130], [145, 105], [110, 200], [200, 160], [300, 50], [270, 80], [320, 140], [290, 170], [280, 215]].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r="5" />
            ))}
          </g>
        </svg>
      );
    case "data-analytics": // cyan -> deep blue, bright bars + line
      return (
        <svg {...svg}>
          <defs>{grad("#16d5ff", "#0a2f8f", "#1478e0")}</defs>
          <rect width="400" height="260" fill={`url(#${id})`} />
          <g stroke="#fff" strokeWidth="1" opacity=".22">
            {[50, 90, 130, 170, 210].map((y) => (
              <path key={y} d={`M0 ${y}H400`} />
            ))}
          </g>
          {[40, 90, 140, 190, 240, 290, 340].map((x, i) => {
            const h = [60, 85, 70, 115, 95, 150, 125][i];
            return <rect key={x} x={x} y={240 - h} width="32" height={h} rx="4" fill={["#ffd166", "#ff7eb6", "#7df9ff", "#b8ff9c"][i % 4]} opacity=".85" />;
          })}
          <path d="M30 195 100 150 160 168 230 108 300 120 375 55" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "engineering-energy": // sky + sun + mountains + panels
      return (
        <svg {...svg}>
          <defs>
            <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#1e90ff" />
              <stop offset="1" stopColor="#bfe6ff" />
            </linearGradient>
            <linearGradient id={`${id}-p`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#2f7bff" />
              <stop offset="1" stopColor="#0b2a8f" />
            </linearGradient>
          </defs>
          <rect width="400" height="260" fill={`url(#${id})`} />
          <circle cx="320" cy="60" r="34" fill="#ffd54a" />
          <circle cx="320" cy="60" r="56" fill="#ffd54a" opacity=".25" />
          <path d="M0 160 70 70 105 108 165 38 235 125 285 85 400 165V260H0Z" fill="#5f7fb8" />
          <path d="M165 38 190 72 172 66 165 80 154 62Z M70 70 86 92 77 89 70 98 62 85Z M285 85 302 106 292 103 285 112 276 101Z" fill="#fff" />
          <path d="M0 180 120 148 260 170 400 142V260H0Z" fill="#3fae58" />
          <g transform="skewX(-20) translate(48 0)">
            {Array.from({ length: 4 }).map((_, r) =>
              Array.from({ length: 7 }).map((__, c) => (
                <rect key={`${r}-${c}`} x={20 + c * 52} y={170 + r * 23} width="48" height="19" rx="2" fill={`url(#${id}-p)`} stroke="#bfe0ff" strokeWidth="1.4" />
              ))
            )}
          </g>
        </svg>
      );
    default: // professional-services: navy -> royal blue with gold accents
      return (
        <svg {...svg}>
          <defs>{grad("#0b2a6b", "#1e7bff", "#1646b8")}</defs>
          <rect width="400" height="260" fill={`url(#${id})`} />
          <circle cx="90" cy="70" r="80" fill="#ffd166" opacity=".18" />
          <circle cx="330" cy="200" r="100" fill="#7df9ff" opacity=".14" />
          <g stroke="#fff" strokeWidth="2" opacity=".28" fill="none">
            <path d="M0 40 400 40M0 90 400 90M0 140 400 140M0 190 400 190" />
            <path d="M80 0 80 260M180 0 180 260M280 0 280 260" />
          </g>
          <path d="M20 215 120 150 190 185 290 105 380 150" fill="none" stroke="#ffd166" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" opacity=".9" />
        </svg>
      );
  }
}
