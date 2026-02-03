/**
 * Queen exit: (from, to) → direction or null; direction from edge.
 */

import type { BoardCoord } from "../types/board.js";
import type { BoardDirection } from "../types/board.js";
import { BOARD_SIZE } from "../constants/chess.js";
import { NORTH, SOUTH, EAST, WEST } from "../constants/directions.js";
import { getNeighborBoardId } from "./neighbor.js";
import type { BoardId } from "../types/board.js";
import type { TransitionResult } from "../types/transition.js";

/** Get exit direction when moving from (fromFile, fromRank) to (toFile, toRank). Returns null if still on board. */
export function getQueenExitDirection(
  _from: BoardCoord,
  to: BoardCoord
): BoardDirection | null {
  if (to.file >= 0 && to.file < BOARD_SIZE && to.rank >= 0 && to.rank < BOARD_SIZE) {
    return null;
  }
  if (to.rank >= BOARD_SIZE) return NORTH;
  if (to.rank < 0) return SOUTH;
  if (to.file >= BOARD_SIZE) return EAST;
  if (to.file < 0) return WEST;
  return null;
}

/** Get direction from a square that is off-board (e.g. rank 8 = north). */
export function directionFromEdge(file: number, rank: number): BoardDirection | null {
  if (rank >= BOARD_SIZE) return NORTH;
  if (rank < 0) return SOUTH;
  if (file >= BOARD_SIZE) return EAST;
  if (file < 0) return WEST;
  return null;
}

/** Compute transition to neighbor board when queen exits in direction. */
export function computeTransition(
  currentBoardId: BoardId,
  direction: BoardDirection
): TransitionResult {
  const toBoardId = getNeighborBoardId(currentBoardId, direction);
  return { direction, toBoardId };
}
