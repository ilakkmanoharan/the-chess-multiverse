/**
 * Validate move: legal and correct turn.
 */

import type { BoardGameState } from "shared";
import type { Move } from "shared";
import { isLegalMove } from "shared";
import type { MoveData } from "shared";

export function validateMove(state: BoardGameState, move: Move): boolean {
  const moveData: MoveData = { from: move.from, to: move.to, promotion: move.promotion };
  return isLegalMove(state.position as Map<string, import("shared").Piece>, moveData, state.turn);
}
