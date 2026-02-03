import { useTransitionStore } from "../../stores/transition-store.js";

export function useTransitionState() {
  const isTransitioning = useTransitionStore((s) => s.isTransitioning);
  const direction = useTransitionStore((s) => s.direction);
  const setTransitioning = useTransitionStore((s) => s.setTransitioning);
  return { isTransitioning, direction, setTransitioning };
}
