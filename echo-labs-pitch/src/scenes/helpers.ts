// Animación de boca: habla en los rangos dados (frames locales).
export const talkAt = (f: number, ranges: [number, number][]) => {
  const on = ranges.some(([a, b]) => f >= a && f < b);
  if (!on) return 0;
  const v = Math.abs(Math.sin(f * 0.55)) * 0.7 + Math.abs(Math.sin(f * 1.3)) * 0.3;
  return v * (Math.sin(f * 0.13) > -0.7 ? 1 : 0.2);
};
export const blinkAt = (f: number, seed = 0) => (f + seed) % 97 < 3;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
