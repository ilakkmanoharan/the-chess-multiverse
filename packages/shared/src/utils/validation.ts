/**
 * Validation helpers for board and moves.
 */

import { BOARD_SIZE } from "../constants/chess.js";
import { isInBounds } from "./coord.js";

export function isValidFile(file: number): boolean {
  return Number.isInteger(file) && file >= 0 && file < BOARD_SIZE;
}

export function isValidRank(rank: number): boolean {
  return Number.isInteger(rank) && rank >= 0 && rank < BOARD_SIZE;
}

export function isValidBoardCoord(file: number, rank: number): boolean {
  return isInBounds(file, rank);
}
