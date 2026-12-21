export const clamp = (n: number) => Math.min(1, Math.max(0, n));
export const range = (p: number, a: number, b: number) =>
  clamp((p - a) / (b - a));
export const opening = (p: number) =>
  range(p, 0.03, 0.36) * (1 - range(p, 0.69, 0.98));
export const slot = (p: number) => Math.round(clamp(p) * 182);
