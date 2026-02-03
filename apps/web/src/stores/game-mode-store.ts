/**
 * Selected game mode: by whole board or by piece.
 */

import { create } from "zustand";

export type GameMode = "whole_board" | "by_piece";

interface GameModeState {
  mode: GameMode;
  setMode: (mode: GameMode) => void;
}

export const useGameModeStore = create<GameModeState>((set) => ({
  mode: "whole_board",
  setMode: (mode) => set({ mode }),
}));
