/**
 * Store selectors.
 */

import { useGameStore } from "./game-store.js";
import { useSessionStore } from "./session-store.js";

export function selectPosition() {
  return useGameStore.getState().position;
}

export function selectTurn() {
  return useGameStore.getState().turn;
}

export function selectCurrentBoardId() {
  return useGameStore.getState().currentBoardId;
}

export function selectSession() {
  return {
    playerId: useSessionStore.getState().playerId,
    boardId: useSessionStore.getState().boardId,
    color: useSessionStore.getState().color,
  };
}
