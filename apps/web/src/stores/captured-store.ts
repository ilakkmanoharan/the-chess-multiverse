import { create } from "zustand";
import type { Piece } from "shared";

interface CapturedState {
  capturedWhite: Piece[];
  capturedBlack: Piece[];
  addCaptured: (piece: Piece) => void;
  reset: () => void;
}

export const useCapturedStore = create<CapturedState>((set) => ({
  capturedWhite: [],
  capturedBlack: [],
  addCaptured: (piece) =>
    set((state) => {
      const list = piece.color === "white" ? state.capturedWhite : state.capturedBlack;
      const next = [...list, piece];
      return piece.color === "white"
        ? { capturedWhite: next }
        : { capturedBlack: next };
    }),
  reset: () => set({ capturedWhite: [], capturedBlack: [] }),
}));
