/**
 * Pawn move generation (forward, capture, optional en passant / first-rank double).
 */

import type { BoardCoord } from "../../types/board.js";
import type { Position } from "../position.js";
import type { Color } from "../../types/piece.js";
import { getPiece } from "../position.js";
import { isInBounds } from "../../utils/coord.js";

const WHITE_FORWARD = 1;
const BLACK_FORWARD = -1;

export function pawnMoves(position: Position, from: BoardCoord, color: Color): BoardCoord[] {
  const targets: BoardCoord[] = [];
  const dir = color === "white" ? WHITE_FORWARD : BLACK_FORWARD;
  const startRank = color === "white" ? 1 : 6;

  // One forward
  const r1 = from.rank + dir;
  if (isInBounds(from.file, r1) && !getPiece(position, from.file, r1)) {
    targets.push({ file: from.file, rank: r1 });
    // Two forward from start
    const r2 = from.rank + 2 * dir;
    if (from.rank === startRank && isInBounds(from.file, r2) && !getPiece(position, from.file, r2)) {
      targets.push({ file: from.file, rank: r2 });
    }
  }

  // Captures
  for (const df of [-1, 1]) {
    const f = from.file + df;
    const r = from.rank + dir;
    if (isInBounds(f, r)) {
      const piece = getPiece(position, f, r);
      if (piece && piece.color !== color) targets.push({ file: f, rank: r });
    }
  }

  return targets;
}
