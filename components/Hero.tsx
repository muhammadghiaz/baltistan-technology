import { site } from "@/lib/site";

/** Panoramic Skardu-style mountain banner, drawn as lightweight SVG. */
function Panorama() {
  return (
    <svg
      viewBox="0 0 1440 400"
      preserveAspectRatio="xMidYMax slice"
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6fb3f5" />
          <stop offset=".55" stopColor="#bfe0fb" />
          <stop offset="1" stopColor="#eef7ff" />
        </linearGradient>
        <linearGradient id="far" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8aa6cc" />
          <stop offset="1" stopColor="#b9cde6" />
        </linearGradient>
        <linearGradient id="mid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5d7aa8" />
          <stop offset="1" stopColor="#8aa3c8" />
        </linearGradient>
        <linearGradient id="fade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity=".92" />
          <stop offset=".45" stopColor="#fff" stopOpacity=".55" />
          <stop offset=".75" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect width="1440" height="400" fill="url(#sky)" />
      {/* clouds */}
      <g fill="#fff" opacity=".85">
        <ellipse cx="560" cy="70" rx="70" ry="14" />
        <ellipse cx="610" cy="60" rx="50" ry="12" />
        <ellipse cx="980" cy="48" rx="90" ry="12" />
        <ellipse cx="1300" cy="95" rx="70" ry="10" />
      </g>

      {/* far range */}
      <path d="M0 250 120 215 210 235 330 190 450 235 560 200 700 245 820 160 930 215 1040 130 1160 190 1270 120 1440 205V400H0Z" fill="url(#far)" />
      <path d="M820 160 790 181 802 178 810 190 822 180 836 192 860 180Z M1040 130 1008 155 1020 152 1028 164 1040 154 1052 166 1080 150Z M1270 120 1240 139 1252 136 1260 148 1272 138 1284 150 1310 140Z" fill="#fff" opacity=".95" />

      {/* main range */}
      <path d="M0 290 90 250 170 275 300 215 420 270 540 225 660 285 780 220 900 160 1010 235 1120 150 1230 215 1340 135 1440 190V400H0Z" fill="url(#mid)" />
      <path d="M900 160 868 176 880 172 890 182 900 174 912 186 936 185Z M1120 150 1090 173 1102 170 1110 181 1122 172 1134 184 1160 174Z M1340 135 1300 164 1314 160 1322 172 1336 162 1350 176 1385 160Z" fill="#fff" />
      <path d="M900 160 936 185 1010 235 960 215 930 190Z M1120 150 1160 174 1230 215 1180 195 1150 175Z M1340 135 1385 160 1440 190 1400 175 1370 155Z" fill="#3f5a86" opacity=".28" />

      {/* foothills + valley */}
      <path d="M0 330 140 300 300 322 480 296 660 326 860 300 1060 328 1250 300 1440 322V400H0Z" fill="#7a9a6a" />
      <path d="M0 352 200 334 420 350 650 332 880 352 1110 334 1330 350 1440 342V400H0Z" fill="#5f8a4f" />

      {/* settlement */}
      <g fill="#e8e4da" opacity=".95">
        {Array.from({ length: 34 }).map((_, i) => {
          const x = 520 + i * 26 + ((i * 37) % 11);
          const y = 342 + ((i * 13) % 14);
          return <rect key={i} x={x} y={y} width={12 + (i % 3) * 3} height={8 + (i % 2) * 3} />;
        })}
      </g>
      {/* trees */}
      <g fill="#2f6b3a">
        {[30, 70, 110, 150, 1290, 1330, 1370, 1410].map((x, i) => (
          <path key={x} d={`M${x} 400 ${x + 9} ${352 - (i % 3) * 8} ${x + 18} 400Z`} />
        ))}
      </g>

      {/* readability veil behind the heading */}
      <rect width="1440" height="400" fill="url(#fade)" />
    </svg>
  );
}

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden" aria-label="Baltistan Technology">
      <div className="relative min-h-[300px] sm:min-h-[340px] lg:min-h-[380px]">
        <Panorama />
        <div className="relative mx-auto flex min-h-[300px] max-w-7xl flex-col justify-center px-4 py-10 sm:min-h-[340px] sm:px-6 lg:min-h-[380px] lg:px-8">
          <h1 className="text-[2.4rem] font-extrabold leading-tight tracking-tight text-navy sm:text-5xl lg:text-6xl">
            {site.name}
          </h1>
          <p className="mt-3 text-lg font-medium text-navy/90 sm:text-2xl">{site.tagline}</p>
          <span className="mt-2 block h-1.5 w-24 rounded-full bg-brand sm:w-32" />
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
