/**
 * Bishop move generation (diagonal rays).
 */

import type { BoardCoord } from "../../types/board.js";
import type { Position } from "../position.js";
import { getPiece } from "../position.js";
import { isInBounds } from "../../utils/coord.js";

const BISHOP_RAYS: [number, number][] = [[-1, -1], [-1, 1], [1, -1], [1, 1]];

function rayMoves(position: Position, from: BoardCoord): BoardCoord[] {
  const targets: BoardCoord[] = [];
  for (const [df, dr] of BISHOP_RAYS) {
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

export function bishopMoves(position: Position, from: BoardCoord): BoardCoord[] {
  return rayMoves(position, from);
}
