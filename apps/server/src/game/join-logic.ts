/**
 * Assign board for new player: 1st = 0,0; 2nd = same board; 3rd+ = neighbor.
 */

import { boardId } from "shared";
import type { GameMode } from "shared";
import { getOrCreateBoard } from "./world.js";
import { ensureNeighbors } from "./board-manager.js";
import { getConnectionsByBoard, setSession } from "./player-session.js";
import type { WebSocket } from "ws";

const CENTER_BOARD = boardId(0, 0);

export interface JoinResult {
  boardId: string;
  color: "white" | "black";
}

function sessionInfo(
  playerId: string,
  boardId: string,
  color: "white" | "black",
  mode?: GameMode
) {
  return { playerId, boardId, color, ...(mode != null && { mode }) };
}

export function assignBoardForNewPlayer(
  ws: WebSocket,
  playerId: string,
  mode?: GameMode
): JoinResult {
  const connectionsOnCenter = getConnectionsByBoard(CENTER_BOARD);
  getOrCreateBoard(CENTER_BOARD);

  if (connectionsOnCenter.length === 0) {
    ensureNeighbors(CENTER_BOARD);
    setSession(ws, sessionInfo(playerId, CENTER_BOARD, "white", mode));
    return { boardId: CENTER_BOARD, color: "white" };
  }

  if (connectionsOnCenter.length === 1) {
    setSession(ws, sessionInfo(playerId, CENTER_BOARD, "black", mode));
    return { boardId: CENTER_BOARD, color: "black" };
  }

  const neighborBoards = [boardId(1, 0), boardId(-1, 0), boardId(0, 1), boardId(0, -1)];
  for (const bid of neighborBoards) {
    const onBoard = getConnectionsByBoard(bid);
    if (onBoard.length < 2) {
      ensureNeighbors(bid);
      getOrCreateBoard(bid);
      setSession(ws, sessionInfo(playerId, bid, "white", mode));
      return { boardId: bid, color: "white" };
    }
  }

  const fallback = boardId(2, 0);
  ensureNeighbors(fallback);
  getOrCreateBoard(fallback);
  setSession(ws, sessionInfo(playerId, fallback, "white", mode));
  return { boardId: fallback, color: "white" };
}

export function generatePlayerId(): string {
  return `p_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}
