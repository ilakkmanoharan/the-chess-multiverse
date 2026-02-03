/**
 * Simple requestAnimationFrame-based ticker for animations.
 */

export function createTicker() {
  let rafId: number | null = null;
  let lastTime = 0;

  const tick = (callback: (deltaMs: number) => void) => {
    const now = performance.now();
    const delta = lastTime ? now - lastTime : 0;
    lastTime = now;
    callback(delta);
    rafId = requestAnimationFrame(() => tick(callback));
  };

  const start = (callback: (deltaMs: number) => void) => {
    lastTime = performance.now();
    rafId = requestAnimationFrame(() => tick(callback));
  };

  const stop = () => {
    if (rafId != null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  };

  return { start, stop };
}
