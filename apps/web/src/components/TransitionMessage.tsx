import { useTransitionStore } from "../stores/transition-store.js";
import { TRANSITION_MESSAGE } from "../constants/transition.js";

export function TransitionMessage() {
  const isTransitioning = useTransitionStore((s) => s.isTransitioning);
  if (!isTransitioning) return null;
  return (
    <span className="text-sm text-amber-600" role="status">
      {TRANSITION_MESSAGE}
    </span>
  );
}
