/**
 * Run an animation for durationMs, calling update(deltaMs) each frame.
 * Returns a Promise that resolves when done.
 */
export function runAnimation(
  getDelta: () => number,
  update: (deltaMs: number) => boolean,
  durationMs: number
): Promise<void> {
  return new Promise((resolve) => {
    let elapsed = 0;
    const tick = () => {
      const delta = getDelta();
      elapsed += delta;
      const done = update(delta) || elapsed >= durationMs;
      if (done) {
        resolve();
        return;
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}
