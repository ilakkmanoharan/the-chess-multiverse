import { createContext, useContext, type ReactNode } from "react";
import { useTransitionStore } from "../stores/transition-store.js";

interface TransitionContextValue {
  isTransitioning: boolean;
  message: string | null;
}

const TransitionContext = createContext<TransitionContextValue>({
  isTransitioning: false,
  message: null,
});

export function TransitionProvider({ children }: { children: ReactNode }) {
  const isTransitioning = useTransitionStore((s) => s.isTransitioning);
  const message = isTransitioning ? "Entering new dimension..." : null;
  return (
    <TransitionContext.Provider value={{ isTransitioning, message }}>
      {children}
    </TransitionContext.Provider>
  );
}

export function useTransition(): TransitionContextValue {
  return useContext(TransitionContext);
}
