/**
 * Queen move generation (rays in all 8 directions).
 */

import type { BoardCoord } from "../../types/board.js";
import type { Position } from "../position.js";
import type { Color } from "../../types/piece.js";
import { getPiece } from "../position.js";
import { isInBounds } from "../../utils/coord.js";

const RAYS: [number, number][] = [
  [-1, -1], [-1, 0], [-1, 1],
  [0, -1],           [0, 1],
  [1, -1],  [1, 0],  [1, 1],
];

function rayMoves(position: Position, from: BoardCoord, _color: Color): BoardCoord[] {
  const targets: BoardCoord[] = [];
  for (const [df, dr] of RAYS) {
    let f = from.file + df;
    let r = from.rank + dr;
    while (isInBounds(f, r)) {
      const piece = getPiece(position, f, r);
      targets.push({ file: f, rank: r });
      if (piece) break;
      f += df;
      r += dr;
    }
  }
  return targets;
}

export function queenMoves(position: Position, from: BoardCoord, color: Color): BoardCoord[] {
  return rayMoves(position, from, color);
}
