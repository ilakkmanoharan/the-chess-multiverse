/**
 * Current board state: boardId, position, turn, status.
 */

import { create } from "zustand";
import type { Piece } from "shared";

export type BoardGameStatus = "active" | "checkmate" | "stalemate";

interface GameState {
  currentBoardId: string | null;
  position: Map<string, Piece>;
  turn: "white" | "black";
  status: BoardGameStatus | null;
  setBoardState: (
    boardId: string,
    position: Map<string, Piece>,
    turn: "white" | "black",
    status?: BoardGameStatus
  ) => void;
  setCurrentBoardId: (boardId: string | null) => void;
  setStatus: (status: BoardGameStatus | null) => void;
  applyMove: (
    from: { file: number; rank: number },
    to: { file: number; rank: number },
    promotion?: "queen" | "rook" | "bishop" | "knight"
  ) => void;
}

export const useGameStore = create<GameState>((set) => ({
  currentBoardId: null,
  position: new Map(),
  turn: "white",
  status: null,
  setBoardState: (boardId, position, turn, status) =>
    set({
      currentBoardId: boardId,
      position: new Map(position),
      turn,
      status: status ?? "active",
    }),
  setCurrentBoardId: (boardId) => set({ currentBoardId: boardId }),
  setStatus: (status) => set({ status }),
  applyMove: (from, to, promotion) =>
    set((state) => {
      const next = new Map(state.position);
      const piece = next.get(`${from.file},${from.rank}`);
      if (!piece) return state;
      next.delete(`${from.file},${from.rank}`);
      const promotedPiece: Piece = promotion
        ? { type: promotion, color: piece.color }
        : piece;
      next.set(`${to.file},${to.rank}`, promotedPiece);
      return {
        position: next,
        turn: state.turn === "white" ? "black" : "white",
      };
    }),
}));
