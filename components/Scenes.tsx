/**
 * Lightweight SVG background art for the service cards.
 * To use your own photographs instead, drop JPG/WebP files into /public/images
 * and swap the <Scene /> in ServiceCard for a next/image.
 */
export function Scene({ slug }: { slug: string }) {
  const id = `g-${slug}`;
  const svgProps = {
    viewBox: "0 0 400 260",
    preserveAspectRatio: "xMidYMid slice" as const,
    className: "absolute inset-0 h-full w-full",
    "aria-hidden": true as const,
  };

  switch (slug) {
    case "business-solutions":
      return (
        <svg {...svgProps}>
          <defs>
            <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#8d9aa8" />
              <stop offset="1" stopColor="#3d4b5c" />
            </linearGradient>
            <filter id={`${id}-b`}><feGaussianBlur stdDeviation="9" /></filter>
          </defs>
          <rect width="400" height="260" fill={`url(#${id})`} />
          <g filter={`url(#${id}-b)`}>
            <rect x="0" y="40" width="130" height="150" fill="#d7dee6" opacity=".55" />
            <rect x="150" y="20" width="110" height="120" fill="#aab6c3" opacity=".6" />
            <circle cx="60" cy="90" r="34" fill="#4f7d5a" opacity=".8" />
            <circle cx="340" cy="70" r="28" fill="#ffd9a0" opacity=".7" />
            <rect x="0" y="175" width="400" height="85" fill="#2b3644" />
          </g>
        </svg>
      );
    case "it-software":
      return (
        <svg {...svgProps}>
          <defs>
            <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#0d1b3a" />
              <stop offset="1" stopColor="#12306b" />
            </linearGradient>
          </defs>
          <rect width="400" height="260" fill={`url(#${id})`} />
          {Array.from({ length: 14 }).map((_, i) => {
            const w = [120, 80, 150, 60, 110, 90, 140, 70, 100, 130, 50, 115, 85, 95][i];
            const x = 24 + (i % 3 === 1 ? 20 : i % 3 === 2 ? 40 : 0);
            const colors = ["#5aa7ff", "#9bd0ff", "#7fe0c6", "#f2b872"];
            return <rect key={i} x={x} y={22 + i * 16} width={w} height="6" rx="3" fill={colors[i % 4]} opacity=".55" />;
          })}
          <rect x="250" y="0" width="150" height="260" fill="#0b2a6b" opacity=".35" />
        </svg>
      );
    case "ai-automation":
      return (
        <svg {...svgProps}>
          <defs>
            <radialGradient id={id} cx=".5" cy=".5" r=".8">
              <stop offset="0" stopColor="#2f8cff" />
              <stop offset=".6" stopColor="#0f4fb3" />
              <stop offset="1" stopColor="#071f55" />
            </radialGradient>
          </defs>
          <rect width="400" height="260" fill={`url(#${id})`} />
          <g stroke="#8fc4ff" strokeWidth="1.5" opacity=".55" fill="none">
            <path d="M0 60h90l30 30h70M0 130h60l25-25h60M0 200h110l30-40h60M400 50h-100l-30 30h-60M400 140h-80l-30 30h-70M400 215h-120l-25-35h-40" />
          </g>
          <g fill="#bfe0ff" opacity=".8">
            {[[90, 60], [120, 90], [190, 90], [60, 130], [145, 105], [110, 200], [200, 160], [300, 50], [270, 80], [320, 140], [290, 170], [280, 215]].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r="3.5" />
            ))}
          </g>
        </svg>
      );
    case "data-analytics":
      return (
        <svg {...svgProps}>
          <defs>
            <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#0a1e4a" />
              <stop offset="1" stopColor="#134a9c" />
            </linearGradient>
          </defs>
          <rect width="400" height="260" fill={`url(#${id})`} />
          <g stroke="#6fa8ff" strokeWidth="1" opacity=".25">
            {[50, 90, 130, 170, 210].map((y) => (
              <path key={y} d={`M0 ${y}H400`} />
            ))}
          </g>
          {[40, 90, 140, 190, 240, 290, 340].map((x, i) => {
            const h = [60, 85, 70, 110, 95, 140, 120][i];
            return <rect key={x} x={x} y={230 - h} width="30" height={h} rx="3" fill="#4ea1ff" opacity={0.35 + i * 0.07} />;
          })}
          <path d="M30 190 100 150 160 165 230 110 300 120 370 60" fill="none" stroke="#bfe0ff" strokeWidth="3" opacity=".7" />
        </svg>
      );
    case "engineering-energy":
      return (
        <svg {...svgProps}>
          <defs>
            <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#5aa9f2" />
              <stop offset="1" stopColor="#cfe6fb" />
            </linearGradient>
            <linearGradient id={`${id}-p`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#1f5fbf" />
              <stop offset="1" stopColor="#0c2f70" />
            </linearGradient>
          </defs>
          <rect width="400" height="260" fill={`url(#${id})`} />
          <path d="M0 150 70 70 105 105 160 40 230 125 280 85 400 160V260H0Z" fill="#6c86a8" />
          <path d="M160 40 182 70 168 66 160 78 150 62Z M70 70 84 90 76 88 70 96 63 84Z M280 85 295 105 287 102 280 110 272 100Z" fill="#fff" />
          <path d="M0 175 120 140 260 165 400 135V260H0Z" fill="#587a52" />
          <g transform="skewX(-20) translate(40 0)">
            {Array.from({ length: 4 }).map((_, r) =>
              Array.from({ length: 7 }).map((__, c) => (
                <rect key={`${r}-${c}`} x={20 + c * 52} y={165 + r * 24} width="48" height="20" rx="2" fill={`url(#${id}-p)`} stroke="#9ec6f5" strokeWidth="1.2" />
              ))
            )}
          </g>
        </svg>
      );
    default:
      return (
        <svg {...svgProps}>
          <defs>
            <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#c9b79c" />
              <stop offset="1" stopColor="#5c4b3c" />
            </linearGradient>
            <filter id={`${id}-b`}><feGaussianBlur stdDeviation="8" /></filter>
          </defs>
          <rect width="400" height="260" fill={`url(#${id})`} />
          <g filter={`url(#${id}-b)`}>
            <rect x="20" y="20" width="110" height="130" fill="#f3ead9" opacity=".7" />
            <rect x="250" y="30" width="120" height="120" fill="#f3ead9" opacity=".55" />
            <circle cx="110" cy="150" r="30" fill="#3a2f27" opacity=".85" />
            <rect x="80" y="170" width="64" height="90" rx="20" fill="#2a3a55" opacity=".9" />
            <circle cx="280" cy="150" r="30" fill="#4a382d" opacity=".85" />
            <rect x="248" y="170" width="64" height="90" rx="20" fill="#7e8aa0" opacity=".9" />
          </g>
        </svg>
      );
  }
}
