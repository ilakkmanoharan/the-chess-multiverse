/**
 * Knight move generation.
 */

import type { BoardCoord } from "../../types/board.js";
import { isInBounds } from "../../utils/coord.js";

const KNIGHT_OFFSETS: [number, number][] = [
  [-2, -1], [-2, 1], [-1, -2], [-1, 2],
  [1, -2], [1, 2], [2, -1], [2, 1],
];

export function knightMoves(from: BoardCoord): BoardCoord[] {
  const targets: BoardCoord[] = [];
  for (const [df, dr] of KNIGHT_OFFSETS) {
    const file = from.file + df;
    const rank = from.rank + dr;
    if (isInBounds(file, rank)) targets.push({ file, rank });
  }
  return targets;
}
