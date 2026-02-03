/**
 * Create board with optional position.
 */

import type { BoardId } from "shared";
import type { BoardGameState } from "shared";
import { createBoardWithPosition } from "./board-manager.js";

export function createBoard(
  boardId: BoardId,
  options?: { position?: BoardGameState["position"] }
): BoardGameState {
  return createBoardWithPosition(boardId, options?.position);
}
