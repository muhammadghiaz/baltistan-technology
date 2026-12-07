import Image from "next/image";
import { findPhoto } from "@/lib/photos";
import { site } from "@/lib/site";

/* ---------- procedural mountain art (deterministic, lightweight SVG) ---------- */

function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Peak = { x: number; y: number; w: number };

/** Jagged ridge line through the peaks, plus lit/shadow facets and a snow cap per peak. */
function buildRange(peaks: Peak[], base: number, seed: number, snowLine: number) {
  const r = rng(seed);
  const pts: [number, number][] = [[-40, base]];
  const facets: string[] = [];
  const snowLit: string[] = [];
  const snowShade: string[] = [];

  peaks.forEach((p, i) => {
    const prev = peaks[i - 1];
    const startX = prev ? prev.x : -40;
    const startY = prev ? prev.y : base - 40;
    // jagged descent between previous peak and this one (saddle)
    const saddleX = (startX + p.x) / 2 + (r() - 0.5) * 30;
    const saddleY = Math.max(startY, p.y) + (base - Math.max(startY, p.y)) * (0.25 + r() * 0.25);
    pts.push([saddleX, saddleY]);
    pts.push([p.x - p.w * 0.18 + (r() - 0.5) * 8, p.y + (base - p.y) * 0.12]);
    pts.push([p.x, p.y]);

    // shadow face (right side), irregular edge
    const h = base - p.y;
    facets.push(
      `M${p.x} ${p.y} L${p.x + p.w * 0.1} ${p.y + h * 0.18} L${p.x + p.w * 0.02} ${p.y + h * 0.34} L${p.x + p.w * 0.16} ${p.y + h * 0.52} L${p.x + p.w * 0.08} ${p.y + h * 0.75} L${p.x + p.w * 0.3} ${base} L${p.x + p.w * 0.9} ${base} L${p.x + p.w * 0.7} ${p.y + h * 0.5} L${p.x + p.w * 0.35} ${p.y + h * 0.22}Z`
    );

    // snow caps: only above the snow line
    const sh = Math.max(0, snowLine - p.y);
    if (sh > 6) {
      const L = p.x - p.w * 0.34;
      const R = p.x + p.w * 0.34;
      const d = sh * 0.9;
      const zig = [
        [L + 4, p.y + d * 0.9],
        [L + p.w * 0.1, p.y + d * 0.55],
        [p.x - p.w * 0.12, p.y + d * 0.85],
        [p.x, p.y + d * 0.5],
        [p.x + p.w * 0.1, p.y + d],
        [p.x + p.w * 0.2, p.y + d * 0.6],
        [R, p.y + d * 0.95],
      ];
      snowLit.push(`M${p.x} ${p.y} L${L} ${p.y + d} ${zig.map(([a, b]) => `L${a} ${b}`).join(" ")} L${p.x} ${p.y}Z`);
      snowShade.push(
        `M${p.x} ${p.y} L${p.x + p.w * 0.1} ${p.y + d * 0.35} L${p.x + p.w * 0.04} ${p.y + d * 0.6} L${p.x + p.w * 0.22} ${p.y + d * 0.55} L${p.x + p.w * 0.3} ${p.y + d * 0.9}Z`
      );
    }
  });
  pts.push([peaks[peaks.length - 1].x + 140, base - 30]);
  pts.push([1480, base]);
  const ridge = `M${pts.map(([a, b]) => `${a.toFixed(1)} ${b.toFixed(1)}`).join(" L")} L1480 460 L-40 460Z`;
  return { ridge, facets: facets.join(" "), snowLit: snowLit.join(" "), snowShade: snowShade.join(" ") };
}

const far = buildRange(
  [
    { x: 150, y: 215, w: 150 }, { x: 380, y: 180, w: 170 }, { x: 610, y: 205, w: 150 },
    { x: 860, y: 150, w: 190 }, { x: 1110, y: 190, w: 160 }, { x: 1330, y: 140, w: 180 },
  ],
  300, 11, 235
);
const mid = buildRange(
  [
    { x: 260, y: 270, w: 190 }, { x: 560, y: 235, w: 210 }, { x: 800, y: 205, w: 190 },
    { x: 1010, y: 125, w: 250 }, { x: 1230, y: 175, w: 200 }, { x: 1400, y: 95, w: 260 },
  ],
  345, 29, 250
);

function Panorama() {
  const grain = "ridge-grain";
  return (
    <svg viewBox="0 0 1440 420" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1f7fe0" />
          <stop offset=".4" stopColor="#64b0f4" />
          <stop offset=".75" stopColor="#b9dcfa" />
          <stop offset="1" stopColor="#eaf5ff" />
        </linearGradient>
        <radialGradient id="sun" cx=".8" cy=".18" r=".55">
          <stop offset="0" stopColor="#fff7dc" stopOpacity=".95" />
          <stop offset=".35" stopColor="#fff2c8" stopOpacity=".35" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="farRock" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9db6d6" />
          <stop offset="1" stopColor="#cfe0f2" />
        </linearGradient>
        <linearGradient id="midRock" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7893bd" />
          <stop offset=".6" stopColor="#6a82ad" />
          <stop offset="1" stopColor="#9db4d3" />
        </linearGradient>
        <linearGradient id="haze" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#eaf4ff" stopOpacity=".85" />
        </linearGradient>
        <linearGradient id="field" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9bb97c" />
          <stop offset="1" stopColor="#5f8f4a" />
        </linearGradient>
        <linearGradient id="field2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6e9a55" />
          <stop offset="1" stopColor="#3f7a3a" />
        </linearGradient>
        <linearGradient id="textFade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity=".88" />
          <stop offset=".4" stopColor="#fff" stopOpacity=".45" />
          <stop offset=".7" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <filter id={grain} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".9 .5" numOctaves="2" seed="4" result="n" />
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 .1  0 0 0 0 .15  0 0 0 0 .3  0 0 0 .5 -.12" />
          <feComposite in2="SourceGraphic" operator="in" />
        </filter>
        <filter id="soft"><feGaussianBlur stdDeviation="14" /></filter>
        <filter id="blur2"><feGaussianBlur stdDeviation="2" /></filter>
      </defs>

      <rect width="1440" height="420" fill="url(#sky)" />
      <rect width="1440" height="420" fill="url(#sun)" />

      {/* soft clouds */}
      <g fill="#fff" filter="url(#soft)" opacity=".9">
        <ellipse cx="520" cy="70" rx="120" ry="16" />
        <ellipse cx="640" cy="52" rx="80" ry="12" />
        <ellipse cx="1040" cy="48" rx="140" ry="14" />
        <ellipse cx="1330" cy="92" rx="100" ry="12" />
        <ellipse cx="260" cy="130" rx="90" ry="10" />
      </g>

      {/* far range */}
      <path d={far.ridge} fill="url(#farRock)" />
      <path d={far.facets} fill="#6f8db6" opacity=".38" />
      <path d={far.snowLit} fill="#fff" opacity=".95" />
      <path d={far.snowShade} fill="#c4d6ee" opacity=".9" />
      <rect y="150" width="1440" height="200" fill="url(#haze)" />

      {/* mid range */}
      <path d={mid.ridge} fill="url(#midRock)" />
      <path d={mid.ridge} fill="#fff" filter={`url(#${grain})`} opacity=".55" />
      <path d={mid.facets} fill="#2f4a7c" opacity=".42" />
      <path d={mid.snowLit} fill="#fff" />
      <path d={mid.snowShade} fill="#b7cae6" />
      {/* glacier streaks */}
      <g stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".55" fill="none">
        <path d="M1010 190 1000 250M1028 200 1030 262M1400 160 1388 240M1415 170 1420 250M800 250 796 290" />
      </g>
      <rect y="250" width="1440" height="130" fill="url(#haze)" />

      {/* foothills */}
      <path d="M-20 350 140 318 300 338 470 312 640 336 820 314 1010 340 1200 316 1460 340V430H-20Z" fill="url(#field)" />
      {/* river */}
      <path d="M-20 372C220 356 420 384 700 366S1180 352 1460 372" fill="none" stroke="#9fd0f2" strokeWidth="7" opacity=".9" />
      <path d="M-20 374C220 358 420 386 700 368S1180 354 1460 374" fill="none" stroke="#fff" strokeWidth="1.5" opacity=".6" />
      <path d="M-20 388 220 372 480 392 760 374 1040 394 1280 376 1460 390V430H-20Z" fill="url(#field2)" />

      {/* village */}
      <g>
        {Array.from({ length: 46 }).map((_, i) => {
          const q = rng(i * 7 + 3);
          const x = 330 + i * 21 + q() * 10;
          const y = 336 + Math.sin(i * 0.6) * 4 + q() * 6;
          const w = 11 + q() * 8;
          const h = 7 + q() * 6;
          const roof = ["#c9553c", "#9a3d2e", "#7d8aa0", "#d98a4a"][i % 4];
          return (
            <g key={i}>
              <rect x={x} y={y} width={w} height={h} fill="#f1ece0" />
              <path d={`M${x - 1} ${y} L${x + w / 2} ${y - 5} L${x + w + 1} ${y}Z`} fill={roof} />
            </g>
          );
        })}
      </g>

      {/* poplars & trees */}
      <g>
        {Array.from({ length: 60 }).map((_, i) => {
          const q = rng(i * 13 + 5);
          const x = (i / 60) * 1500 - 20 + q() * 16;
          const y = 376 + q() * 30;
          const tall = 20 + q() * 26;
          const c = ["#2c6a35", "#37803f", "#235a2d"][i % 3];
          return <path key={i} d={`M${x} ${y} Q${x - 5} ${y - tall * 0.5} ${x} ${y - tall} Q${x + 5} ${y - tall * 0.5} ${x} ${y}Z`} fill={c} />;
        })}
      </g>

      <rect width="1440" height="420" fill="url(#textFade)" />
    </svg>
  );
}

export function Hero() {
  const photo = findPhoto("hero");
  return (
    <section className="relative isolate overflow-hidden" aria-label="Baltistan Technology">
      <div className={`relative ${photo ? "" : "min-h-[300px] sm:min-h-[360px] lg:min-h-[420px]"}`}>
        {photo ? (
          /* The supplied banner already contains the brand name and icons,
             so it is shown on its own; the heading stays for search engines and screen readers. */
          <>
            {/* blurred copy of the photo fills the sides so it reads as a full-width banner */}
            <Image src={photo} alt="" aria-hidden="true" fill sizes="100vw" className="scale-125 object-cover blur-xl" />
            <div className="absolute inset-0 bg-white/10" />
            <Image
              src={photo}
              alt="Baltistan Technology – clean energy, renewable solutions and smart technologies in Baltistan"
              width={702}
              height={325}
              priority
              sizes="(min-width: 900px) 820px, 100vw"
              className="relative mx-auto block h-auto w-full max-w-[820px]"
            />
            <h1 className="sr-only">{site.name}</h1>
            <p className="sr-only">{site.tagline}</p>
          </>
        ) : (
          <>
            <Panorama />
            <div className="relative mx-auto flex min-h-[300px] max-w-7xl flex-col justify-center px-4 py-10 sm:min-h-[360px] sm:px-6 lg:min-h-[420px] lg:px-8">
              <h1 className="text-[2.4rem] font-extrabold leading-tight tracking-tight text-navy sm:text-5xl lg:text-6xl">
                {site.name}
              </h1>
              <p className="mt-3 text-lg font-medium text-navy/90 sm:text-2xl">{site.tagline}</p>
              <span className="mt-2 block h-1.5 w-24 rounded-full bg-brand sm:w-32" />
            </div>
          </>
        )}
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
