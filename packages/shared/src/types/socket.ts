/**
 * WebSocket client/server event payloads.
 */

import type { Move } from "./game.js";
import type { BoardId } from "./board.js";

/** Game mode: by whole board (classic) or by single piece. */
export type GameMode = "whole_board" | "by_piece";

export type ClientMessage =
  | { type: "join"; playerId: string; displayName?: string; mode?: GameMode }
  | { type: "move"; boardId: BoardId; move: Move }
  | { type: "ping" };

export type ServerMessage =
  | { type: "joined"; playerId: string; boardId: BoardId; color: "white" | "black" }
  | {
      type: "game_state";
      boardId: BoardId;
      position: Record<string, { type: string; color: string }>;
      turn: string;
      status?: "active" | "checkmate" | "stalemate";
      mode?: GameMode;
    }
  | { type: "move_applied"; boardId: BoardId; move: Move; status?: "active" | "checkmate" | "stalemate" }
  | { type: "board_transition"; fromBoardId: BoardId; toBoardId: BoardId; direction: string }
  | { type: "error"; code: string; message: string }
  | { type: "pong" };
