import { buildRange, rng } from "@/lib/mountains";
import { site } from "@/lib/site";

/*
 * Custom Baltistan banner (vector, stays sharp at any size).
 * Local touch: Karakoram peaks, Skardu valley, Kharpocho-style fort, Balti flat-roof houses,
 * poplars and the Indus. Services: solar array, wind turbine, hydropower powerhouse with
 * pylon line, and a glowing data network in the sky.
 * viewBox 1600 x 300; the art is anchored right so the heading on the left stays readable.
 */

const far = buildRange(
  [
    { x: 170, y: 175, w: 120 }, { x: 350, y: 150, w: 140 }, { x: 540, y: 120, w: 150 },
    { x: 720, y: 88, w: 160 }, { x: 900, y: 110, w: 150 }, { x: 1080, y: 62, w: 170 },
    { x: 1260, y: 98, w: 150 }, { x: 1440, y: 46, w: 180 }, { x: 1590, y: 90, w: 140 },
  ],
  222, 11, 150
);
const mid = buildRange(
  [
    { x: 260, y: 205, w: 150 }, { x: 470, y: 178, w: 160 }, { x: 680, y: 150, w: 170 },
    { x: 860, y: 140, w: 150 }, { x: 1040, y: 104, w: 190 }, { x: 1220, y: 138, w: 160 },
    { x: 1380, y: 82, w: 200 }, { x: 1560, y: 120, w: 150 },
  ],
  252, 29, 172
);

function Pylon({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#274a8a" strokeWidth="1.6" fill="none" strokeLinecap="round">
      <path d="M0 -34 -9 0M0 -34 9 0M-5 -16 5 -16M-7 -6 7 -6M-11 -30 11 -30M-8 -34 8 -34" />
    </g>
  );
}

function Banner() {
  const village = Array.from({ length: 34 }).map((_, i) => {
    const q = rng(i * 7 + 3);
    const x = 960 + i * 18 + q() * 8;
    const y = 252 + Math.sin(i * 0.7) * 3 + q() * 4;
    return { x, y, w: 11 + q() * 7, h: 7 + q() * 6, wood: i % 3 === 0 };
  });
  const poplars = Array.from({ length: 44 }).map((_, i) => {
    const q = rng(i * 13 + 5);
    return { x: 880 + i * 17 + q() * 10, y: 268 + q() * 12, t: 20 + q() * 22, c: ["#1f6b36", "#2f8a45", "#195a2d"][i % 3] };
  });
  const nodes: [number, number][] = [[980, 26], [1090, 40], [1200, 22], [1300, 44], [1410, 28], [1510, 50]];

  return (
    <svg
      viewBox="0 0 1600 300"
      preserveAspectRatio="xMaxYMid slice"
      className="absolute right-0 top-0 h-full w-auto min-w-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="b-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1668d8" />
          <stop offset=".45" stopColor="#4fa6f2" />
          <stop offset=".85" stopColor="#bfe0fb" />
          <stop offset="1" stopColor="#eaf5ff" />
        </linearGradient>
        <radialGradient id="b-sun" cx=".62" cy=".12" r=".4">
          <stop offset="0" stopColor="#fff6d6" stopOpacity=".95" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="b-far" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fa9d0" />
          <stop offset="1" stopColor="#c9dbf0" />
        </linearGradient>
        <linearGradient id="b-mid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6c88b6" />
          <stop offset="1" stopColor="#9bb2d4" />
        </linearGradient>
        <linearGradient id="b-haze" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#eaf4ff" stopOpacity=".8" />
        </linearGradient>
        <linearGradient id="b-field" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a4c27f" />
          <stop offset="1" stopColor="#5c9148" />
        </linearGradient>
        <linearGradient id="b-panel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2f7bff" />
          <stop offset="1" stopColor="#0b2a8f" />
        </linearGradient>
        <filter id="b-glow"><feGaussianBlur stdDeviation="2.2" /></filter>
      </defs>

      <rect width="1600" height="300" fill="url(#b-sky)" />
      <rect width="1600" height="300" fill="url(#b-sun)" />

      {/* far + mid Karakoram ranges */}
      <path d={far.ridge} fill="url(#b-far)" />
      <path d={far.facets} fill="#6f8db6" opacity=".35" />
      <path d={far.snowLit} fill="#fff" opacity=".95" />
      <path d={far.snowShade} fill="#c4d6ee" />
      <rect y="120" width="1600" height="130" fill="url(#b-haze)" />
      <path d={mid.ridge} fill="url(#b-mid)" />
      <path d={mid.facets} fill="#2f4a7c" opacity=".4" />
      <path d={mid.snowLit} fill="#fff" />
      <path d={mid.snowShade} fill="#b7cae6" />

      {/* data network in the sky (AI & data) */}
      <g stroke="#fff" strokeWidth="1.2" opacity=".75" fill="none">
        <path d={`M${nodes.map(([a, b]) => `${a} ${b}`).join(" L")}`} />
        <path d="M1090 40 1150 78 1300 44M1200 22 1250 70M1410 28 1360 74" />
      </g>
      <g fill="#fff">
        {nodes.map(([a, b], i) => (
          <g key={i}>
            <circle cx={a} cy={b} r="7" opacity=".25" filter="url(#b-glow)" />
            <circle cx={a} cy={b} r="3.2" />
          </g>
        ))}
        <circle cx="1150" cy="78" r="2.6" /><circle cx="1250" cy="70" r="2.6" /><circle cx="1360" cy="74" r="2.6" />
      </g>

      {/* valley floor */}
      <path d="M0 262 140 246 300 258 480 242 680 258 880 244 1080 256 1280 242 1460 254 1600 246V300H0Z" fill="url(#b-field)" />
      <path d="M0 276C200 262 420 290 700 272S1200 258 1600 276" fill="none" stroke="#8fd0f5" strokeWidth="9" />
      <path d="M0 278C200 264 420 292 700 274S1200 260 1600 278" fill="none" stroke="#fff" strokeWidth="1.4" opacity=".7" />
      <path d="M0 288 260 276 540 292 820 278 1100 292 1380 278 1600 288V300H0Z" fill="#3f7a3a" />

      {/* Kharpocho-style fort on its rock */}
      <g>
        <path d="M1090 252 1110 226 1135 218 1170 222 1196 238 1215 252Z" fill="#9a8468" />
        <path d="M1110 226 1135 218 1160 224" fill="none" stroke="#7d6a52" strokeWidth="1.5" />
        <rect x="1122" y="204" width="62" height="20" fill="#c9ae86" />
        <path d="M1122 204h6v-4h6v4h6v-4h6v4h6v-4h6v4h6v-4h6v4h6v-4h6v4" fill="#c9ae86" stroke="#c9ae86" strokeWidth="1" />
        <rect x="1140" y="190" width="18" height="16" fill="#d8bf98" />
        <path d="M1140 190h4v-3h4v3h4v-3h4v3" fill="#d8bf98" stroke="#d8bf98" />
        <rect x="1146" y="196" width="4" height="7" fill="#6b5640" />
      </g>

      {/* hydropower powerhouse, penstock and pylon line (engineering & energy) */}
      <g>
        <path d="M820 200 862 246" stroke="#4d6b9a" strokeWidth="5" strokeLinecap="round" />
        <path d="M820 200 862 246" stroke="#bfe0ff" strokeWidth="1.5" strokeDasharray="3 5" />
        <rect x="850" y="244" width="40" height="22" fill="#f4f1e8" />
        <path d="M846 244 870 232 894 244Z" fill="#1677e8" />
        <rect x="864" y="252" width="12" height="14" fill="#274a8a" />
        <path d="M880 240 872 254h6l-4 10 11-14h-6l4-10Z" fill="#ffd54a" transform="translate(-22 -2) scale(.9)" />
        <path d="M850 268 890 268" stroke="#8fd0f5" strokeWidth="5" />
      </g>
      <Pylon x={930} y={254} s={1.1} />
      <Pylon x={1040} y={250} s={1.2} />
      <Pylon x={1330} y={248} s={1.2} />
      <Pylon x={1480} y={252} s={1.1} />
      <g stroke="#274a8a" strokeWidth="1" fill="none" opacity=".8">
        <path d="M930 224Q985 232 1040 218M1040 218Q1190 240 1330 216M1330 216Q1405 230 1480 222M894 244Q912 232 930 224" />
      </g>

      {/* Balti village: flat-roofed houses and poplars */}
      <g>
        {village.map((h, i) => (
          <g key={i}>
            <rect x={h.x} y={h.y} width={h.w} height={h.h} fill="#efe6d4" />
            <rect x={h.x - 1} y={h.y - 2} width={h.w + 2} height="3" fill={h.wood ? "#9a6b43" : "#b9a587"} />
            <rect x={h.x + h.w / 2 - 1.5} y={h.y + h.h - 4} width="3" height="4" fill="#6b5640" />
          </g>
        ))}
      </g>
      <g>
        {poplars.map((p, i) => (
          <path key={i} d={`M${p.x} ${p.y} Q${p.x - 5} ${p.y - p.t * 0.5} ${p.x} ${p.y - p.t} Q${p.x + 5} ${p.y - p.t * 0.5} ${p.x} ${p.y}Z`} fill={p.c} />
        ))}
      </g>

      {/* solar array (renewable energy) */}
      <g transform="translate(0 0) skewX(-18)">
        {Array.from({ length: 2 }).map((_, r) =>
          Array.from({ length: 6 }).map((__, c) => (
            <rect key={`${r}-${c}`} x={650 + c * 27 + 100} y={256 + r * 14} width="24" height="11" rx="1" fill="url(#b-panel)" stroke="#bfe0ff" strokeWidth=".9" />
          ))
        )}
      </g>

      {/* wind turbine */}
      <g>
        <path d="M1448 252 1451 182 1454 252Z" fill="#fff" />
        <g transform="translate(1451 180)" stroke="#fff" strokeWidth="3" strokeLinecap="round">
          <path d="M0 0 0 -52M0 0 45 26M0 0 -45 26" />
          <circle r="4" fill="#fff" />
        </g>
      </g>
    </svg>
  );
}

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden" aria-label="Baltistan Technology">
      <div className="relative aspect-[10/4.2] w-full sm:aspect-auto sm:h-[32vh] sm:min-h-[170px] sm:max-h-[380px]">
        <Banner />
        {/* readability fade behind the heading */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/70 to-transparent sm:via-white/55 sm:to-transparent" />
        <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-center px-4 sm:px-6 lg:px-8">
          <h1 className="text-[1.65rem] font-extrabold leading-tight tracking-tight text-navy sm:text-[clamp(2rem,7vh,3.6rem)]">
            {site.name}
          </h1>
          <p className="mt-1 text-[0.8rem] font-semibold text-navy/90 sm:mt-2 sm:text-[clamp(1rem,3vh,1.6rem)]">{site.tagline}</p>
          <span className="mt-2 block h-1.5 w-20 rounded-full bg-brand sm:w-28" />
          <p className="mt-2 hidden text-sm font-medium tracking-wide text-navy/70 md:block">
            Skardu · Gilgit-Baltistan
          </p>
        </div>
      </div>
    </section>
  );
}

export function Wave() {
  return (
    <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="block h-14 w-full sm:h-20" aria-hidden="true">
      <path d="M0 50C200 10 400 90 700 55S1200 5 1440 45V90H0Z" fill="#cfe4fb" />
      <path d="M0 62C240 30 460 95 760 66S1230 28 1440 60V90H0Z" fill="#1677e8" />
      <path d="M0 76C260 54 520 98 820 78S1270 58 1440 76V90H0Z" fill="#0b2a6b" />
    </svg>
  );
}
