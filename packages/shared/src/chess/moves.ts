/**
 * Move representation for a single board.
 */

import type { BoardCoord } from "../types/board.js";

export type PromotionType = "queen" | "rook" | "bishop" | "knight";

export interface MoveData {
  from: BoardCoord;
  to: BoardCoord;
  promotion?: PromotionType;
}

export function moveKey(from: BoardCoord, to: BoardCoord): string {
  return `${from.file},${from.rank}-${to.file},${to.rank}`;
}
