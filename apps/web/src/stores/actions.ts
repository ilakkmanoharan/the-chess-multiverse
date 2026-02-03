/**
 * Dispatch actions that update stores from WS messages.
 */

import { useGameStore } from "./game-store.js";
import { useSessionStore } from "./session-store.js";
import { useTransitionStore } from "./transition-store.js";
import { positionObjectToMap } from "../lib/position-map.js";

export function dispatchGameState(
  boardId: string,
  position: Record<string, { type: string; color: string }>,
  turn: string,
  status?: "active" | "checkmate" | "stalemate"
) {
  const map = positionObjectToMap(position);
  useGameStore.getState().setBoardState(boardId, map, turn as "white" | "black", status);
}

export function dispatchJoined(playerId: string, boardId: string, color: "white" | "black") {
  useSessionStore.getState().setSession(playerId, boardId, color);
}

export function dispatchMoveApplied(
  _boardId: string,
  move: {
    from: { file: number; rank: number };
    to: { file: number; rank: number };
    promotion?: "queen" | "rook" | "bishop" | "knight";
  },
  status?: "active" | "checkmate" | "stalemate"
) {
  useGameStore.getState().applyMove(move.from, move.to, move.promotion);
  if (status) useGameStore.getState().setStatus(status);
}

export function dispatchBoardTransition(
  fromBoardId: string,
  toBoardId: string,
  direction?: string
) {
  useTransitionStore.getState().setTransitioning(true, direction ?? null);
  const session = useSessionStore.getState();
  if (session.boardId === fromBoardId && session.color && session.playerId) {
    useSessionStore.getState().setSession(session.playerId, toBoardId, session.color);
    useGameStore.getState().setCurrentBoardId(toBoardId);
  }
  const duration = 800;
  setTimeout(() => {
    useTransitionStore.getState().setTransitioning(false, null);
  }, duration);
}
