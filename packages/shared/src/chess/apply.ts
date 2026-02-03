/**
 * Apply a move to a position and return the new position (no legality check).
 */

import type { Position } from "./position.js";
import type { MoveData } from "./moves.js";
import type { Piece } from "../types/piece.js";
import { getPiece, setPiece, removePiece, copyPosition } from "./position.js";

export function applyMove(position: Position, move: MoveData): Position {
  const piece = getPiece(position, move.from.file, move.from.rank);
  if (!piece) return position;

  let next = removePiece(copyPosition(position), move.from.file, move.from.rank);
  const promoted = move.promotion
    ? ({ type: move.promotion, color: piece.color } as Piece)
    : piece;
  next = setPiece(next, move.to.file, move.to.rank, promoted);
  return next;
}
