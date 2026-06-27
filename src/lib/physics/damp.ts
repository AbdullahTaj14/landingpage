// Framerate-independent exponential damping (Lerp-toward-target that feels the
// same at 60fps or 144fps). `lambda` is roughly "how many times per second the
// gap to target closes by ~63%" — higher = snappier, lower = heavier/laggier.
export function damp(current: number, target: number, lambda: number, dtSeconds: number): number {
  return current + (target - current) * (1 - Math.exp(-lambda * dtSeconds));
}
