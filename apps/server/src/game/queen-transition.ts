/**
 * Process move: apply and detect queen transition.
 */

import type { BoardGameState } from "shared";
import type { Move } from "shared";
import { getExitDirection } from "shared";
import { computeTransition } from "shared";
import { applyMoveToBoard } from "./apply-move.js";
import { validateMove } from "./validate-move.js";

export interface ProcessMoveResult {
  newState: BoardGameState;
  transition?: { toBoardId: string; direction: string };
}

export function processMove(
  state: BoardGameState,
  move: Move
): ProcessMoveResult {
  if (!validateMove(state, move)) {
    throw new Error("Invalid move");
  }
  const direction = getExitDirection({ from: move.from, to: move.to });
  const newState = applyMoveToBoard(state, move);
  if (direction) {
    const { toBoardId } = computeTransition(state.boardId, direction);
    return { newState, transition: { toBoardId, direction } };
  }
  return { newState };
}
