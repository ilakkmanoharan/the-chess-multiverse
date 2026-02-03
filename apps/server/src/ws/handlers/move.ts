/**
 * Handle move: validate, apply, broadcast move_applied / board_transition.
 */

import type { WebSocket } from "ws";
import type { Move } from "shared";
import { getSession } from "../../game/player-session.js";
import { getBoard, setBoard } from "../../game/world.js";
import { processMove } from "../../game/queen-transition.js";
import { getConnectionsByBoard, setSession } from "../../game/player-session.js";
import { ensureNeighbors } from "../../game/board-manager.js";
import { broadcast } from "../send.js";

export function handleMove(ws: WebSocket, boardId: string, move: Move): void {
  const session = getSession(ws);
  if (!session || session.boardId !== boardId) {
    return;
  }
  const state = getBoard(boardId);
  if (!state) return;
  if (state.turn !== session.color) return;

  try {
    const { newState, transition } = processMove(state, move);
    setBoard(boardId, newState);
    const connections = getConnectionsByBoard(boardId);
    broadcast(connections, {
      type: "move_applied",
      boardId,
      move,
      status: newState.status ?? "active",
    });

    if (transition) {
      ensureNeighbors(transition.toBoardId);
      setSession(ws, { ...session, boardId: transition.toBoardId });
      broadcast(connections, {
        type: "board_transition",
        fromBoardId: boardId,
        toBoardId: transition.toBoardId,
        direction: transition.direction,
      });
    }
  } catch {
    broadcast([ws], { type: "error", code: "INVALID_MOVE", message: "Invalid move" });
  }
}
