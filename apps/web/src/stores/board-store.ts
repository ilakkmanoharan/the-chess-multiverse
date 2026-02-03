/**
 * Neighbor boards: Map<boardId, position>.
 */

import { create } from "zustand";
import type { Piece } from "shared";

interface BoardStoreState {
  neighborBoards: Map<string, Map<string, Piece>>;
  setNeighborBoard: (boardId: string, position: Map<string, Piece>) => void;
}

export const useBoardStore = create<BoardStoreState>((set) => ({
  neighborBoards: new Map(),
  setNeighborBoard: (boardId, position) =>
    set((state) => {
      const next = new Map(state.neighborBoards);
      next.set(boardId, new Map(position));
      return { neighborBoards: next };
    }),
}));
