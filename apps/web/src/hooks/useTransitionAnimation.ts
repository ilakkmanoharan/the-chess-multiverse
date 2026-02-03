import { useCallback } from "react";
import { useTransitionStore } from "../stores/transition-store.js";
import { TRANSITION_DURATION_MS } from "../constants/transition.js";
import { delay } from "../utils/delay.js";

/**
 * Play transition effect: set transitioning true, wait duration, set false.
 * Used when triggering transition from UI (e.g. board nav).
 */
export function useTransitionAnimation() {
  const setTransitioning = useTransitionStore((s) => s.setTransitioning);

  const playTransition = useCallback(async (direction?: string) => {
    setTransitioning(true, direction ?? null);
    await delay(TRANSITION_DURATION_MS);
    setTransitioning(false, null);
  }, [setTransitioning]);

  return { playTransition };
}
