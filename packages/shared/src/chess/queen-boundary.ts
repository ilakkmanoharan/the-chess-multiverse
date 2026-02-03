/**
 * Detect queen exit (move crosses board edge).
 */

import type { MoveData } from "./moves.js";
import { getQueenExitDirection } from "../board/transition.js";
import type { BoardDirection } from "../types/board.js";

export function isQueenExit(move: MoveData): boolean {
  const dir = getQueenExitDirection(move.from, move.to);
  return dir !== null;
}

export function getExitDirection(move: MoveData): BoardDirection | null {
  return getQueenExitDirection(move.from, move.to);
}
