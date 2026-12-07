import { buildRange, rng } from "@/lib/mountains";
import { site } from "@/lib/site";

/*
 * Animated vector banner of Baltistan (stays sharp at any size).
 * Local touch: Karakoram peaks, Skardu valley, Kharpocho-style fort, Balti flat-roof houses,
 * poplars and the Indus. Services: solar array, wind turbine, hydropower powerhouse with
 * pylon line, and a glowing data network. Animation is CSS (see globals.css) and is turned
 * off automatically for visitors who prefer reduced motion.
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
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#2a4678" strokeWidth="1.6" fill="none" strokeLinecap="round">
      <path d="M0 -34 -9 0M0 -34 9 0M-5 -16 5 -16M-7 -6 7 -6M-11 -30 11 -30M-8 -34 8 -34" />
    </g>
  );
}

function Cloud({ y, s = 1, cls = "", o = 0.85 }: { y: number; s?: number; cls?: string; o?: number }) {
  return (
    <g className={`b-cloud ${cls}`} opacity={o}>
      <g transform={`translate(0 ${y}) scale(${s})`} fill="#fff" filter="url(#b-soft)">
        <ellipse cx="60" cy="0" rx="70" ry="10" />
        <ellipse cx="105" cy="-7" rx="45" ry="9" />
        <ellipse cx="25" cy="3" rx="40" ry="7" />
      </g>
    </g>
  );
}

function Bird({ y, cls = "", s = 1 }: { y: number; cls?: string; s?: number }) {
  return (
    <g className={`b-bird ${cls}`}>
      <g transform={`translate(0 ${y}) scale(${s})`} fill="none" stroke="#1d2f55" strokeWidth="1.6" strokeLinecap="round" opacity=".7">
        <path d="M0 0q5-6 10 0q5-6 10 0" />
        <path d="M30 8q4-5 8 0q4-5 8 0" />
        <path d="M-22 10q3-4 6 0q3-4 6 0" />
      </g>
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
  const nodes: [number, number][] = [[980, 121], [1090, 135], [1200, 117], [1300, 139], [1410, 123], [1510, 145]];
  const glints: [number, number, number][] = [[1080, 124, 0], [1440, 111, 1.1], [720, 140, 2.2], [1380, 137, 0.6], [1040, 152, 1.7], [1260, 147, 2.8]];

  return (
    <svg
      viewBox="0 0 1600 300"
      preserveAspectRatio="xMaxYMax slice"
      className="absolute right-0 top-0 h-full w-auto min-w-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="b-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a74d0" />
          <stop offset=".5" stopColor="#6fb1ea" />
          <stop offset=".88" stopColor="#c8e2f6" />
          <stop offset="1" stopColor="#eef6fc" />
        </linearGradient>
        <radialGradient id="b-sun" cx=".66" cy=".1" r=".42">
          <stop offset="0" stopColor="#fff4cf" stopOpacity="1" />
          <stop offset=".4" stopColor="#fff0c0" stopOpacity=".35" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="b-far" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8aa3c6" />
          <stop offset="1" stopColor="#c6d8ec" />
        </linearGradient>
        <linearGradient id="b-mid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7a8aa3" />
          <stop offset=".55" stopColor="#6d7f9f" />
          <stop offset="1" stopColor="#9fb1cb" />
        </linearGradient>
        <linearGradient id="b-haze" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#e9f3fb" stopOpacity=".85" />
        </linearGradient>
        <linearGradient id="b-field" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a9b983" />
          <stop offset="1" stopColor="#5f8b47" />
        </linearGradient>
        <linearGradient id="b-panel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2f7bff" />
          <stop offset="1" stopColor="#0b2a8f" />
        </linearGradient>
        {/* organic ridge edges instead of straight polygons */}
        <filter id="b-rough" x="-2%" y="-5%" width="104%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency=".035 .06" numOctaves="3" seed="7" result="t" />
          <feDisplacementMap in="SourceGraphic" in2="t" scale="9" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        {/* rock grain, clipped to the mountain shape */}
        <filter id="b-grain" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".75 .3" numOctaves="3" seed="3" result="n" />
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 .12  0 0 0 0 .16  0 0 0 0 .26  0 0 0 .9 -.28" />
          <feComposite in2="SourceGraphic" operator="in" />
        </filter>
        {/* fine photographic noise over everything */}
        <filter id="b-film" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="9" />
          <feColorMatrix type="matrix" values="0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 .22 0" />
        </filter>
        <filter id="b-soft"><feGaussianBlur stdDeviation="5" /></filter>
        <filter id="b-glow"><feGaussianBlur stdDeviation="2.4" /></filter>
        <filter id="b-dof"><feGaussianBlur stdDeviation=".7" /></filter>
        <radialGradient id="b-vig" cx=".5" cy=".5" r=".75">
          <stop offset=".6" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#0a1a3a" stopOpacity=".28" />
        </radialGradient>
      </defs>

      <rect width="1600" height="300" fill="url(#b-sky)" />
      <rect className="b-sunpulse" width="1600" height="300" fill="url(#b-sun)" />

      <Cloud y={118} s={1.25} cls="slow" o={0.5} />
      <Cloud y={150} s={1} cls="" o={0.75} />
      <Cloud y={96} s={0.9} cls="mid" o={0.6} />

      {/* far range (slightly soft = depth of field) */}
      <g transform="translate(0 75.6) scale(1 .7)">
      <g filter="url(#b-dof)">
        <g filter="url(#b-rough)">
          <path d={far.ridge} fill="url(#b-far)" />
          <path d={far.facets} fill="#6a86b0" opacity=".38" />
          <path d={far.snowLit} fill="#fff" opacity=".96" />
          <path d={far.snowShade} fill="#c0d2ea" />
        </g>
      </g>
      </g>
      <rect y="150" width="1600" height="110" fill="url(#b-haze)" />

      {/* mid range with rock grain */}
      <g transform="translate(0 75.6) scale(1 .7)">
      <g filter="url(#b-rough)">
        <path d={mid.ridge} fill="url(#b-mid)" />
        <path d={mid.facets} fill="#2b4170" opacity=".45" />
        <path d={mid.snowLit} fill="#fff" />
        <path d={mid.snowShade} fill="#b3c6e2" />
      </g>
      <path d={mid.ridge} fill="#fff" filter="url(#b-grain)" opacity=".7" />
      <g stroke="#fff" strokeWidth="2" opacity=".4" fill="none" strokeLinecap="round">
        <path d="M1040 130 1034 168M1052 134 1058 176M1380 108 1372 150M1394 112 1400 156" />
      </g>
      </g>

      {/* glints on the snow */}
      <g fill="#fff">
        {glints.map(([x, y, d], i) => (
          <path key={i} className="b-glint" style={{ animationDelay: `${d}s` }} d={`M${x} ${y - 7}L${x + 1.6} ${y - 1.6}L${x + 7} ${y}L${x + 1.6} ${y + 1.6}L${x} ${y + 7}L${x - 1.6} ${y + 1.6}L${x - 7} ${y}L${x - 1.6} ${y - 1.6}Z`} />
        ))}
      </g>

      {/* data network in the sky: flowing lines, pulsing nodes */}
      <g stroke="#fff" strokeWidth="1.3" opacity=".8" fill="none">
        <path className="b-net" d={`M${nodes.map(([a, b]) => `${a} ${b}`).join(" L")}`} />
        <path className="b-net" d="M1090 135 1150 170 1300 139M1200 117 1250 165M1410 123 1360 168" />
      </g>
      <g fill="#fff">
        {nodes.map(([a, b], i) => (
          <g key={i}>
            <circle className="b-pulse" style={{ animationDelay: `${i * 0.45}s` }} cx={a} cy={b} r="5" opacity=".5" />
            <circle cx={a} cy={b} r="3" />
          </g>
        ))}
        <circle cx="1150" cy="170" r="2.6" /><circle cx="1250" cy="165" r="2.6" /><circle cx="1360" cy="168" r="2.6" />
      </g>

      <Bird y={128} s={1} />
      <Bird y={150} s={0.8} cls="two" />

      {/* valley floor */}
      <path d="M0 262 140 246 300 258 480 242 680 258 880 244 1080 256 1280 242 1460 254 1600 246V300H0Z" fill="url(#b-field)" />
      <path d="M0 262 140 246 300 258 480 242 680 258 880 244 1080 256 1280 242 1460 254 1600 246V300H0Z" fill="#fff" filter="url(#b-grain)" opacity=".35" />
      <path d="M0 276C200 262 420 290 700 272S1200 258 1600 276" fill="none" stroke="#7fc4ea" strokeWidth="9" />
      <path className="b-flow" d="M0 277C200 263 420 291 700 273S1200 259 1600 277" fill="none" stroke="#fff" strokeWidth="2" opacity=".75" />
      <path className="b-flow" style={{ animationDuration: "4.6s", animationDelay: "-1.5s" }} d="M0 273C200 259 420 287 700 269S1200 255 1600 273" fill="none" stroke="#dff2fc" strokeWidth="1.2" opacity=".6" />
      <path d="M0 288 260 276 540 292 820 278 1100 292 1380 278 1600 288V300H0Z" fill="#3b743a" />

      {/* Kharpocho-style fort on its rock */}
      <g>
        <path d="M1090 252 1110 226 1135 218 1170 222 1196 238 1215 252Z" fill="#8f7b62" />
        <path d="M1090 252 1110 226 1135 218 1170 222 1196 238 1215 252Z" fill="#fff" filter="url(#b-grain)" opacity=".6" />
        <rect x="1122" y="204" width="62" height="20" fill="#c3a883" />
        <path d="M1122 204h6v-4h6v4h6v-4h6v4h6v-4h6v4h6v-4h6v4h6v-4h6v4" fill="#c3a883" stroke="#c3a883" strokeWidth="1" />
        <rect x="1140" y="190" width="18" height="16" fill="#d3ba94" />
        <path d="M1140 190h4v-3h4v3h4v-3h4v3" fill="#d3ba94" stroke="#d3ba94" />
        <rect x="1146" y="196" width="4" height="7" fill="#6b5640" />
        <rect x="1122" y="204" width="62" height="20" fill="#000" opacity=".1" transform="translate(30 0) scale(.5 1)" />
      </g>

      {/* hydropower powerhouse, penstock and pylon line (engineering & energy) */}
      <g>
        <path d="M820 200 862 246" stroke="#4d6b9a" strokeWidth="5" strokeLinecap="round" />
        <path className="b-net" d="M820 200 862 246" stroke="#bfe0ff" strokeWidth="1.5" fill="none" />
        <rect x="850" y="244" width="40" height="22" fill="#f1eee4" />
        <path d="M846 244 870 232 894 244Z" fill="#1677e8" />
        <rect x="864" y="252" width="12" height="14" fill="#274a8a" />
        <path className="b-blink" d="M880 240 872 254h6l-4 10 11-14h-6l4-10Z" fill="#ffd54a" transform="translate(-22 -2) scale(.9)" />
        <path d="M850 268 890 268" stroke="#8fd0f5" strokeWidth="5" />
      </g>
      <Pylon x={930} y={254} s={1.1} />
      <Pylon x={1040} y={250} s={1.2} />
      <Pylon x={1330} y={248} s={1.2} />
      <Pylon x={1480} y={252} s={1.1} />
      <g stroke="#2a4678" strokeWidth="1" fill="none" opacity=".8">
        <path d="M930 224Q985 232 1040 218M1040 218Q1190 240 1330 216M1330 216Q1405 230 1480 222M894 244Q912 232 930 224" />
      </g>

      {/* Balti village: flat-roofed houses and poplars */}
      <g>
        {village.map((h, i) => (
          <g key={i}>
            <rect x={h.x} y={h.y} width={h.w} height={h.h} fill="#e9dfca" />
            <rect x={h.x + h.w * 0.55} y={h.y} width={h.w * 0.45} height={h.h} fill="#000" opacity=".12" />
            <rect x={h.x - 1} y={h.y - 2} width={h.w + 2} height="3" fill={h.wood ? "#8f6540" : "#b2a082"} />
            <rect x={h.x + h.w / 2 - 1.5} y={h.y + h.h - 4} width="3" height="4" fill="#5e4a36" />
          </g>
        ))}
      </g>
      <g>
        {poplars.map((p, i) => (
          <path key={i} d={`M${p.x} ${p.y} Q${p.x - 5} ${p.y - p.t * 0.5} ${p.x} ${p.y - p.t} Q${p.x + 5} ${p.y - p.t * 0.5} ${p.x} ${p.y}Z`} fill={p.c} />
        ))}
      </g>

      {/* solar array (renewable energy) */}
      <g transform="skewX(-18)">
        {Array.from({ length: 2 }).map((_, r) =>
          Array.from({ length: 6 }).map((__, c) => (
            <rect key={`${r}-${c}`} x={750 + c * 27} y={256 + r * 14} width="24" height="11" rx="1" fill="url(#b-panel)" stroke="#bfe0ff" strokeWidth=".9" />
          ))
        )}
      </g>

      {/* wind turbine with spinning blades */}
      <g>
        <path d="M1448 252 1451 182 1454 252Z" fill="#f4f7fb" />
        <g transform="translate(1451 180)">
          <g className="b-blades" stroke="#fff" strokeWidth="3" strokeLinecap="round">
            <path d="M0 0 0 -52M0 0 45 26M0 0 -45 26" />
          </g>
          <circle r="4" fill="#fff" />
        </g>
      </g>

      {/* photographic finish: film grain + soft vignette */}
      <rect width="1600" height="300" filter="url(#b-film)" />
      <rect width="1600" height="300" fill="url(#b-vig)" />
    </svg>
  );
}

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden" aria-label="Baltistan Technology">
      <div className="home-banner relative aspect-[10/4.2] w-full">
        <Banner />
        {/* readability fade behind the heading */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/70 to-transparent sm:via-white/55" />
        <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-center px-4 sm:px-6 lg:px-8">
          <h1 className="text-[1.65rem] font-extrabold leading-tight tracking-tight text-navy sm:text-[clamp(1.8rem,6vh,3.4rem)]">
            {site.name}
          </h1>
          <p className="mt-1 text-[0.8rem] font-semibold text-navy/90 sm:mt-1.5 sm:text-[clamp(0.95rem,2.6vh,1.5rem)]">{site.tagline}</p>
          <span className="mt-2 block h-1.5 w-20 rounded-full bg-brand sm:w-28" />
          <p className="mt-2 hidden text-sm font-medium tracking-wide text-navy/70 md:block">Skardu · Gilgit-Baltistan</p>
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
