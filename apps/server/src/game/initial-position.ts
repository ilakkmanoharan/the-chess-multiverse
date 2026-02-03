/**
 * Create initial board position using shared standard position.
 */

import { standardStartingPosition } from "shared";
import type { BoardGameState } from "shared";
import type { BoardId } from "shared";

export function createInitialPosition() {
  return standardStartingPosition();
}

export function createInitialBoardState(boardIdStr: BoardId): BoardGameState {
  const position = createInitialPosition();
  return {
    boardId: boardIdStr,
    position,
    turn: "white",
    status: "active",
    whitePlayerId: null,
    blackPlayerId: null,
    controllerWhite: "ai",
    controllerBlack: "ai",
  };
}
