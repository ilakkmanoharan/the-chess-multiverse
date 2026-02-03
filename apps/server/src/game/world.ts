/**
 * World = map of board id → board state.
 */

import type { BoardId } from "shared";
import { boardId } from "shared";
import type { BoardGameState } from "shared";
import { createEmptyBoardState } from "./board-state.js";
import { createInitialBoardState } from "./initial-position.js";

const CENTER = boardId(0, 0);
const boards = new Map<BoardId, BoardGameState>();

export function getBoard(boardId: BoardId): BoardGameState | undefined {
  return boards.get(boardId);
}

export function getOrCreateBoard(boardId: BoardId): BoardGameState {
  let state = boards.get(boardId);
  if (!state) {
    state = boardId === CENTER ? createInitialBoardState(boardId) : createEmptyBoardState(boardId);
    boards.set(boardId, state);
  }
  return state;
}

export function setBoard(boardId: BoardId, state: BoardGameState): void {
  boards.set(boardId, state);
}
