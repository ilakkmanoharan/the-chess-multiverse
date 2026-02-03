import type { LobbyBoard } from "../types/lobby.js";

/**
 * Stub: get open boards (could call fetchBoards or Firestore).
 */
export async function getOpenBoards(): Promise<LobbyBoard[]> {
  return [];
}

/**
 * Stub: join a board. In real flow, navigate to game and send join via WS.
 */
export function joinBoard(_boardId: string): void {
  // Caller should navigate to /game and WS will send join on mount.
}
