/**
 * Player session: playerId, boardId, color.
 */

import { create } from "zustand";

interface SessionState {
  playerId: string | null;
  boardId: string | null;
  color: "white" | "black" | null;
  setSession: (playerId: string, boardId: string, color: "white" | "black") => void;
  clearSession: () => void;
}

export const useSessionStore = create<SessionState>((set) => ({
  playerId: null,
  boardId: null,
  color: null,
  setSession: (playerId, boardId, color) => set({ playerId, boardId, color }),
  clearSession: () => set({ playerId: null, boardId: null, color: null }),
}));
