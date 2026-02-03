/**
 * Execute AI turn: pick random move, apply, broadcast.
 */

import type { BoardId } from "shared";
import { pickRandomLegalMove } from "../ai/random-move.js";
import { getBoard, setBoard } from "./world.js";
import { processMove } from "./queen-transition.js";
import { getConnectionsByBoard } from "./player-session.js";
import { broadcast } from "../ws/send.js";
import { boardStateToPositionObject } from "./state-to-wire.js";

export function executeAITurn(boardId: BoardId): void {
  const state = getBoard(boardId);
  if (!state) return;
  if (state.controllerWhite === "human" && state.turn === "white") return;
  if (state.controllerBlack === "human" && state.turn === "black") return;

  const move = pickRandomLegalMove(state);
  if (!move) return;

  const { newState } = processMove(state, move);
  setBoard(boardId, newState);
  const connections = getConnectionsByBoard(boardId);
  broadcast(connections, { type: "move_applied", boardId, move });
  broadcast(connections, {
    type: "game_state",
    boardId,
    position: boardStateToPositionObject(newState),
    turn: newState.turn,
  });
}
