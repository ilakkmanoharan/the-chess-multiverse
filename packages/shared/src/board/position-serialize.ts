/**
 * Position Map <-> plain object for Firestore/WebSocket.
 */

import type { Piece } from "../types/piece.js";
import type { Position } from "../chess/position.js";

export type PositionObject = Record<string, { type: string; color: string }>;

export function positionToObject(position: Position): PositionObject {
  const obj: PositionObject = {};
  position.forEach((piece, key) => {
    obj[key] = { type: piece.type, color: piece.color };
  });
  return obj;
}

export function objectToPosition(obj: PositionObject): Position {
  const map = new Map<string, Piece>();
  for (const [key, val] of Object.entries(obj)) {
    if (val && typeof val.type === "string" && (val.color === "white" || val.color === "black")) {
      map.set(key, { type: val.type as Piece["type"], color: val.color });
    }
  }
  return map;
}
