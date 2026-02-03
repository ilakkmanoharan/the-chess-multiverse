/**
 * Transition state when moving between boards (queen exit).
 */

import { create } from "zustand";

interface TransitionState {
  isTransitioning: boolean;
  direction: string | null;
  setTransitioning: (value: boolean, direction?: string | null) => void;
}

export const useTransitionStore = create<TransitionState>((set) => ({
  isTransitioning: false,
  direction: null,
  setTransitioning: (value, direction = null) =>
    set({ isTransitioning: value, direction }),
}));
