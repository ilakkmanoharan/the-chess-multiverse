import type { Container } from "pixi.js";
import { tileToPixels } from "../coords.js";

/**
 * Animate a piece container from (file, rank) to (toFile, toRank) over durationMs.
 * Call update in a ticker loop; returns true when done.
 */
export function createPieceMoveAnimation(
  container: Container,
  from: { file: number; rank: number },
  to: { file: number; rank: number },
  durationMs: number
): (deltaMs: number) => boolean {
  const start = tileToPixels(from.file, from.rank);
  const end = tileToPixels(to.file, to.rank);
  container.x = start.x;
  container.y = start.y;
  let elapsed = 0;
  return (deltaMs: number) => {
    elapsed += deltaMs;
    const t = Math.min(1, elapsed / durationMs);
    const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    container.x = start.x + (end.x - start.x) * eased;
    container.y = start.y + (end.y - start.y) * eased;
    return t >= 1;
  };
}
