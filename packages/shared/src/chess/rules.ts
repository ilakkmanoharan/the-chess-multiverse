/**
 * High-level chess rules (stub; delegates to legal/apply/check).
 */

import type { Position } from "./position.js";
import type { MoveData } from "./moves.js";
import type { Color } from "../types/piece.js";
import { getLegalMovesFiltered } from "./check.js";

export function isLegalMove(position: Position, move: MoveData, turn: Color): boolean {
  const legal = getLegalMovesFiltered(position, turn);
  return legal.some(
    (m) =>
      m.from.file === move.from.file &&
      m.from.rank === move.from.rank &&
      m.to.file === move.to.file &&
      m.to.rank === move.to.rank &&
      (move.promotion == null ? m.promotion == null : m.promotion === move.promotion)
  );
}

export function getLegalMovesForSquare(position: Position, file: number, rank: number, turn: Color): MoveData[] {
  const legal = getLegalMovesFiltered(position, turn);
  return legal.filter((m) => m.from.file === file && m.from.rank === rank);
}

export { getLegalMoves } from "./legal.js";
export { getLegalMovesFiltered } from "./check.js";
export { applyMove } from "./apply.js";
