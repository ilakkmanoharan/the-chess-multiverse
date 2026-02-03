/**
 * Board state to wire format (position object for game_state message).
 */

import type { BoardGameState } from "shared";
import { positionToObject } from "shared";

export function boardStateToPositionObject(state: BoardGameState): Record<string, { type: string; color: string }> {
  return positionToObject(state.position as Map<string, import("shared").Piece>);
}
