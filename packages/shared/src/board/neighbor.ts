/**
 * Neighbor board IDs (N/S/E/W).
 */

import type { BoardId } from "../types/board.js";
import type { BoardDirection } from "../types/board.js";
import { neighborBoardId as getNeighbor } from "../utils/coord.js";

export function getNeighborBoardId(boardId: BoardId, direction: BoardDirection): BoardId {
  return getNeighbor(boardId, direction);
}

export function getAllNeighborIds(boardId: BoardId): Record<BoardDirection, BoardId> {
  return {
    north: getNeighbor(boardId, "north"),
    south: getNeighbor(boardId, "south"),
    east: getNeighbor(boardId, "east"),
    west: getNeighbor(boardId, "west"),
  };
}
