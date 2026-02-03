/**
 * Pick a random legal move.
 */

import type { BoardGameState } from "shared";
import type { Move } from "shared";
import { getLegalMovesForBoard } from "./legal-moves.js";

export function pickRandomLegalMove(state: BoardGameState): Move | null {
  const legal = getLegalMovesForBoard(state);
  if (legal.length === 0) return null;
  const m = legal[Math.floor(Math.random() * legal.length)]!;
  return { from: m.from, to: m.to, promotion: m.promotion };
}
