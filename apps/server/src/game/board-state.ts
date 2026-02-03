/**
 * Single board game state type.
 */

import type { BoardId } from "shared";
import type { Piece } from "shared";
import type { BoardGameState } from "shared";

export type { BoardId, Piece, BoardGameState };

export function createEmptyBoardState(boardId: BoardId): BoardGameState {
  return {
    boardId,
    position: new Map(),
    turn: "white",
    status: "active",
    whitePlayerId: null,
    blackPlayerId: null,
    controllerWhite: "ai",
    controllerBlack: "ai",
  };
}
