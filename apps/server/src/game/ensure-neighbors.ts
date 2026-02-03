/**
 * Ensure four neighbors exist for a board (create with empty/initial as needed).
 */

import type { BoardId } from "shared";
import { ensureNeighbors as doEnsure } from "./board-manager.js";

export function ensureFourNeighbors(boardId: BoardId): void {
  doEnsure(boardId);
}
