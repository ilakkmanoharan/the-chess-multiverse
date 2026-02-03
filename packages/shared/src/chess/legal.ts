/**
 * Generate all legal moves for the side to move (no check filtering yet).
 */

import type { Position } from "./position.js";
import type { MoveData, PromotionType } from "./moves.js";
import type { Color, Piece } from "../types/piece.js";
import { getPiece } from "./position.js";
import { kingMoves } from "./pieces/king.js";
import { queenMoves } from "./pieces/queen.js";
import { rookMoves } from "./pieces/rook.js";
import { bishopMoves } from "./pieces/bishop.js";
import { knightMoves } from "./pieces/knight.js";
import { pawnMoves } from "./pieces/pawn.js";

const PROMOTION_RANKS: Record<Color, number> = { white: 7, black: 0 };
const PROMOTION_TYPES: PromotionType[] = ["queen", "rook", "bishop", "knight"];

function movesFrom(position: Position, file: number, rank: number, piece: Piece): MoveData[] {
  const from = { file, rank };
  let toCoords: { file: number; rank: number }[] = [];
  switch (piece.type) {
    case "king":
      toCoords = kingMoves(from);
      break;
    case "queen":
      toCoords = queenMoves(position, from, piece.color);
      break;
    case "rook":
      toCoords = rookMoves(position, from);
      break;
    case "bishop":
      toCoords = bishopMoves(position, from);
      break;
    case "knight":
      toCoords = knightMoves(from);
      break;
    case "pawn":
      toCoords = pawnMoves(position, from, piece.color);
      break;
  }
  const destPiece = (f: number, r: number) => getPiece(position, f, r);
  return toCoords
    .filter((to) => {
      const p = destPiece(to.file, to.rank);
      return !p || p.color !== piece.color;
    })
    .flatMap((to) => {
      const needsPromotion = piece.type === "pawn" && to.rank === PROMOTION_RANKS[piece.color];
      if (needsPromotion) {
        return PROMOTION_TYPES.map((promotion) => ({ from, to, promotion }));
      }
      return [{ from, to }];
    });
}

export function getLegalMoves(position: Position, turn: Color): MoveData[] {
  const result: MoveData[] = [];
  for (let file = 0; file < 8; file++) {
    for (let rank = 0; rank < 8; rank++) {
      const piece = getPiece(position, file, rank);
      if (piece && piece.color === turn) {
        result.push(...movesFrom(position, file, rank, piece));
      }
    }
  }
  return result;
}
