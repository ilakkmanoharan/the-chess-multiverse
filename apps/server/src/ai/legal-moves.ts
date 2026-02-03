/**
 * Get legal moves for board state (uses shared).
 */

import type { BoardGameState } from "shared";
import { getLegalMovesFiltered } from "shared";
import type { MoveData } from "shared";

export function getLegalMovesForBoard(state: BoardGameState): MoveData[] {
  return getLegalMovesFiltered(
    state.position as Map<string, import("shared").Piece>,
    state.turn
  );
}
