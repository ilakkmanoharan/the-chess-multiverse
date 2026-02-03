/**
 * Queen board-transition result.
 */

import type { BoardId } from "./board.js";
import type { BoardDirection } from "./board.js";

export interface TransitionResult {
  direction: BoardDirection;
  toBoardId: BoardId;
}
