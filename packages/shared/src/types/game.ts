/**
 * Game and player state types.
 */

import type { BoardId } from "./board.js";
import type { Color, Piece } from "./piece.js";
import type { BoardCoord } from "./board.js";

export type PlayerId = string;

/** Who controls a board: human or AI. */
export type BoardController = "human" | "ai";

/** Game outcome for a board. */
export type BoardGameStatus = "active" | "checkmate" | "stalemate";

/** Single board state: position and who is playing. */
export interface BoardGameState {
  boardId: BoardId;
  position: Map<string, Piece>; // key: "file,rank" e.g. "3,1"
  turn: Color;
  status?: BoardGameStatus; // set after each move; "active" | "checkmate" | "stalemate"
  whitePlayerId: PlayerId | null;
  blackPlayerId: PlayerId | null;
  controllerWhite: BoardController;
  controllerBlack: BoardController;
}

/** Player's view: which board they are on and their color. */
export interface PlayerView {
  playerId: PlayerId;
  currentBoardId: BoardId;
  color: Color;
}

/** A move on a single board (from/to in board coords). */
export interface Move {
  from: BoardCoord;
  to: BoardCoord;
  promotion?: "queen" | "rook" | "bishop" | "knight";
}
