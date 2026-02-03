/**
 * Client game types (re-export + view types).
 */

import type { BoardId } from "shared";
import type { Color } from "shared";
import type { Piece } from "shared";

export type { BoardId, Color, Piece };

export interface BoardView {
  boardId: string;
  position: Map<string, Piece>;
  turn: Color;
}
