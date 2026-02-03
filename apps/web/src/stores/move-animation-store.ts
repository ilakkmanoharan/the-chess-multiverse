/**
 * Pending move to animate before applying to game state.
 * WebSocketProvider sets this on move_applied; MoveAnimationLayer runs animation then dispatches.
 */

import { create } from "zustand";

export interface PendingMoveAnimation {
  boardId: string;
  move: {
    from: { file: number; rank: number };
    to: { file: number; rank: number };
    promotion?: "queen" | "rook" | "bishop" | "knight";
  };
  status?: "active" | "checkmate" | "stalemate";
}

interface MoveAnimationState {
  pending: PendingMoveAnimation | null;
  setPending: (p: PendingMoveAnimation | null) => void;
  clearPending: () => void;
}

export const useMoveAnimationStore = create<MoveAnimationState>((set) => ({
  pending: null,
  setPending: (p) => set({ pending: p }),
  clearPending: () => set({ pending: null }),
}));
