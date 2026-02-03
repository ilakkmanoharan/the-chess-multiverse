import type { LobbyBoard } from "../types/lobby.js";

/**
 * Stub: fetch open boards. Replace with Firestore or HTTP API.
 */
export async function fetchBoards(): Promise<LobbyBoard[]> {
  return [];
}

/**
 * Stub: create a new game. In real flow, server creates board and returns boardId.
 */
export async function createGame(): Promise<{ boardId: string }> {
  return { boardId: "0,0" };
}
