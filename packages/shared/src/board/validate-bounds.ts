/**
 * Bounds validation and clamping.
 */

import { BOARD_SIZE } from "../constants/chess.js";
import { isInBounds } from "../utils/coord.js";

export function assertInBounds(file: number, rank: number): void {
  if (!isInBounds(file, rank)) {
    throw new RangeError(
      `Coordinates (${file}, ${rank}) out of board bounds [0, ${BOARD_SIZE})`
    );
  }
}

export function clampToBoard(file: number, rank: number): { file: number; rank: number } {
  return {
    file: Math.max(0, Math.min(BOARD_SIZE - 1, file)),
    rank: Math.max(0, Math.min(BOARD_SIZE - 1, rank)),
  };
}
