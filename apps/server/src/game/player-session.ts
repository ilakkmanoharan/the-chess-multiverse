/**
 * Map connection/socket → playerId, boardId, color, mode.
 */

import type { WebSocket } from "ws";
import type { GameMode } from "shared";

export interface SessionInfo {
  playerId: string;
  boardId: string;
  color: "white" | "black";
  mode?: GameMode;
}

const sessions = new Map<WebSocket, SessionInfo>();

export function getSession(ws: WebSocket): SessionInfo | undefined {
  return sessions.get(ws);
}

export function setSession(ws: WebSocket, info: SessionInfo): void {
  sessions.set(ws, info);
}

export function removeSession(ws: WebSocket): void {
  sessions.delete(ws);
}

export function getConnectionsByBoard(boardId: string): WebSocket[] {
  const result: WebSocket[] = [];
  for (const [ws, info] of sessions) {
    if (info.boardId === boardId) result.push(ws);
  }
  return result;
}
