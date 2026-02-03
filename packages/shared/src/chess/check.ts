/**
 * Check and checkmate detection.
 */

import type { Position } from "./position.js";
import type { Color } from "../types/piece.js";
import { getPiece } from "./position.js";
import { getLegalMoves } from "./legal.js";
import { applyMove } from "./apply.js";
function findKing(position: Position, color: Color): { file: number; rank: number } | null {
  for (let file = 0; file < 8; file++) {
    for (let rank = 0; rank < 8; rank++) {
      const p = getPiece(position, file, rank);
      if (p && p.type === "king" && p.color === color) return { file, rank };
    }
  }
  return null;
}

/** True if the given color's king is under attack. */
export function isInCheck(position: Position, color: Color): boolean {
  const king = findKing(position, color);
  if (!king) return false;
  const opponent: Color = color === "white" ? "black" : "white";
  const opponentMoves = getLegalMoves(position, opponent);
  return opponentMoves.some(
    (m) => m.to.file === king.file && m.to.rank === king.rank
  );
}

import type { MoveData } from "./moves.js";

/** Filter legal moves to those that don't leave own king in check. */
export function getLegalMovesFiltered(position: Position, turn: Color): MoveData[] {
  const candidates = getLegalMoves(position, turn);
  return candidates.filter((move) => {
    const next = applyMove(position, move);
    return !isInCheck(next, turn);
  });
}

/** True if the side to move has no legal moves (checkmate or stalemate). */
export function hasNoLegalMoves(position: Position, turn: Color): boolean {
  return getLegalMovesFiltered(position, turn).length === 0;
}

/** True if checkmate (in check and no legal moves). */
export function isCheckmate(position: Position, turn: Color): boolean {
  return isInCheck(position, turn) && hasNoLegalMoves(position, turn);
}

/** True if stalemate (not in check and no legal moves). */
export function isStalemate(position: Position, turn: Color): boolean {
  return !isInCheck(position, turn) && hasNoLegalMoves(position, turn);
}

/** Game outcome for the side that just moved (after their move). */
export type GameStatus = "active" | "checkmate" | "stalemate";

/**
 * Get game status after the given side has moved (e.g. check if opponent is now checkmated or stalemated).
 * Pass the position and the side that *just* moved (opponent is now to move).
 */
export function getGameStatusAfterMove(position: Position, sideThatJustMoved: Color): GameStatus {
  const opponent: Color = sideThatJustMoved === "white" ? "black" : "white";
  if (isCheckmate(position, opponent)) return "checkmate";
  if (isStalemate(position, opponent)) return "stalemate";
  return "active";
}
