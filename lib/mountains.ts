/** Deterministic helpers for drawing mountain ranges as lightweight SVG paths. */

export function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export type Peak = { x: number; y: number; w: number };

/** Jagged ridge line through the peaks, shadow facets, and lit/shaded snow caps. */
export function buildRange(peaks: Peak[], base: number, seed: number, snowLine: number, width = 1600) {
  const r = rng(seed);
  const pts: [number, number][] = [[-40, base]];
  const facets: string[] = [];
  const snowLit: string[] = [];
  const snowShade: string[] = [];

  peaks.forEach((p, i) => {
    const prev = peaks[i - 1];
    const startX = prev ? prev.x : -40;
    const startY = prev ? prev.y : base - 30;
    const saddleX = (startX + p.x) / 2 + (r() - 0.5) * 20;
    const saddleY = Math.max(startY, p.y) + (base - Math.max(startY, p.y)) * (0.25 + r() * 0.25);
    pts.push([saddleX, saddleY]);
    pts.push([p.x - p.w * 0.18 + (r() - 0.5) * 6, p.y + (base - p.y) * 0.12]);
    pts.push([p.x, p.y]);

    const h = base - p.y;
    facets.push(
      `M${p.x} ${p.y} L${p.x + p.w * 0.1} ${p.y + h * 0.18} L${p.x + p.w * 0.02} ${p.y + h * 0.34} L${p.x + p.w * 0.16} ${p.y + h * 0.52} L${p.x + p.w * 0.08} ${p.y + h * 0.75} L${p.x + p.w * 0.3} ${base} L${p.x + p.w * 0.9} ${base} L${p.x + p.w * 0.7} ${p.y + h * 0.5} L${p.x + p.w * 0.35} ${p.y + h * 0.22}Z`
    );

    const sh = Math.max(0, snowLine - p.y);
    if (sh > 5) {
      const L = p.x - p.w * 0.34;
      const R = p.x + p.w * 0.34;
      const d = sh * 0.9;
      const zig = [
        [L + 3, p.y + d * 0.9],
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
  const last = peaks[peaks.length - 1];
  pts.push([last.x + 120, base - 25]);
  pts.push([width + 40, base]);
  const ridge = `M${pts.map(([a, b]) => `${a.toFixed(1)} ${b.toFixed(1)}`).join(" L")} L${width + 40} ${base + 200} L-40 ${base + 200}Z`;
  return { ridge, facets: facets.join(" "), snowLit: snowLit.join(" "), snowShade: snowShade.join(" ") };
}
