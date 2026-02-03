/**
 * King move generation (non-check-aware; caller filters).
 */

import type { BoardCoord } from "../../types/board.js";
import { isInBounds } from "../../utils/coord.js";

const KING_OFFSETS: [number, number][] = [
  [-1, -1], [-1, 0], [-1, 1],
  [0, -1],           [0, 1],
  [1, -1],  [1, 0],  [1, 1],
];

export function kingMoves(from: BoardCoord): BoardCoord[] {
  const targets: BoardCoord[] = [];
  for (const [df, dr] of KING_OFFSETS) {
    const file = from.file + df;
    const rank = from.rank + dr;
    if (isInBounds(file, rank)) targets.push({ file, rank });
  }
  return targets;
}
