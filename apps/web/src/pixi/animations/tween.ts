import { easeInOutQuad } from "shared";

/**
 * Simple tween: value from 0 to 1 over duration using easing.
 */
export function tween(
  durationMs: number,
  ease: (t: number) => number = easeInOutQuad
): (elapsedMs: number) => number {
  return (elapsedMs: number) => {
    if (elapsedMs >= durationMs) return 1;
    return ease(elapsedMs / durationMs);
  };
}
