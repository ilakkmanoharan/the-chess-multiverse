/**
 * Handle join: assign board, send joined + game_state.
 */

import type { WebSocket } from "ws";
import type { GameMode } from "shared";
import { assignBoardForNewPlayer } from "../../game/join-logic.js";
import { getBoard } from "../../game/world.js";
import { getSession } from "../../game/player-session.js";
import { boardStateToPositionObject } from "../../game/state-to-wire.js";
import { send } from "../send.js";

export function handleJoin(ws: WebSocket, playerId: string, mode?: GameMode): void {
  const result = assignBoardForNewPlayer(ws, playerId, mode);
  const state = getBoard(result.boardId);
  if (!state) return;
  const session = getSession(ws);
  send(ws, {
    type: "joined",
    playerId,
    boardId: result.boardId,
    color: result.color,
  });
  send(ws, {
    type: "game_state",
    boardId: result.boardId,
    position: boardStateToPositionObject(state),
    turn: state.turn,
    status: state.status ?? "active",
    ...(session?.mode != null && { mode: session.mode }),
  });
}
