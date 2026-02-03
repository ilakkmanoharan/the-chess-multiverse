/**
 * Apply a move to board state (uses shared apply).
 */

import type { BoardGameState } from "shared";
import type { Move } from "shared";
import { applyMove as applyMoveToPosition, getGameStatusAfterMove } from "shared";
import type { Position } from "shared";

export function applyMoveToBoard(state: BoardGameState, move: Move): BoardGameState {
  const nextPosition = applyMoveToPosition(state.position as Position, move);
  const nextTurn = state.turn === "white" ? "black" : "white";
  const status = getGameStatusAfterMove(nextPosition, state.turn);
  return {
    ...state,
    position: nextPosition,
    turn: nextTurn,
    status,
  };
}
