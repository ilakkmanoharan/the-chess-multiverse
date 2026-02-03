/**
 * Standard chess starting position (shared by server/seed).
 */

import type { Position } from "../chess/position.js";
import { setPiece } from "../chess/position.js";
import type { Piece } from "../types/piece.js";

const BACK_RANK: Array<{ file: number; type: Piece["type"] }> = [
  { file: 0, type: "rook" },
  { file: 1, type: "knight" },
  { file: 2, type: "bishop" },
  { file: 3, type: "queen" },
  { file: 4, type: "king" },
  { file: 5, type: "bishop" },
  { file: 6, type: "knight" },
  { file: 7, type: "rook" },
];

export function standardStartingPosition(): Position {
  let position = new Map<string, Piece>();
  for (const { file, type } of BACK_RANK) {
    position = setPiece(position, file, 0, { type, color: "white" });
    position = setPiece(position, file, 7, { type, color: "black" });
  }
  for (let file = 0; file < 8; file++) {
    position = setPiece(position, file, 1, { type: "pawn", color: "white" });
    position = setPiece(position, file, 6, { type: "pawn", color: "black" });
  }
  return position;
}
