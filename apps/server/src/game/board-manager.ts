/**
 * Ensure neighbors exist; create board with position.
 */

import type { BoardId } from "shared";
import type { BoardGameState } from "shared";
import { getAllNeighborIds } from "shared";
import { getOrCreateBoard, setBoard } from "./world.js";
import { createInitialBoardState } from "./initial-position.js";

export function ensureNeighbors(boardId: BoardId): void {
  const neighbors = getAllNeighborIds(boardId);
  for (const dir of Object.keys(neighbors) as Array<keyof typeof neighbors>) {
    getOrCreateBoard(neighbors[dir]);
  }
}

export function createBoardWithPosition(
  boardId: BoardId,
  position?: BoardGameState["position"]
): BoardGameState {
  const state = position
    ? { ...createInitialBoardState(boardId), position }
    : createInitialBoardState(boardId);
  setBoard(boardId, state);
  return state;
}
