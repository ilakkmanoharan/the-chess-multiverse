/**
 * Position object (from WS/Firestore) to Map for client state.
 */

import type { Piece } from "shared";
import { objectToPosition } from "shared";

export type PositionObject = Record<string, { type: string; color: string }>;

export function positionObjectToMap(obj: PositionObject): Map<string, Piece> {
  return objectToPosition(obj);
}
