/**
 * Board ID helpers (re-export + extras).
 */

import { boardId, parseBoardId } from "./coord.js";
import type { BoardId } from "../types/board.js";

export { boardId, parseBoardId };

export function boardIdFromCoords(wx: number, wy: number): BoardId {
  return boardId(wx, wy);
}
