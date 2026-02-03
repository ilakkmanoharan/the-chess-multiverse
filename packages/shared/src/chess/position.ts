/**
 * Position representation: piece map keyed by "file,rank".
 */

import type { Piece } from "../types/piece.js";
import { boardCoordKey } from "../utils/coord.js";

export type Position = Map<string, Piece>;

export function positionKey(file: number, rank: number): string {
  return boardCoordKey(file, rank);
}

export function getPiece(position: Position, file: number, rank: number): Piece | undefined {
  return position.get(positionKey(file, rank));
}

export function setPiece(position: Position, file: number, rank: number, piece: Piece): Position {
  const next = new Map(position);
  next.set(positionKey(file, rank), piece);
  return next;
}

export function removePiece(position: Position, file: number, rank: number): Position {
  const next = new Map(position);
  next.delete(positionKey(file, rank));
  return next;
}

export function copyPosition(position: Position): Position {
  return new Map(position);
}
