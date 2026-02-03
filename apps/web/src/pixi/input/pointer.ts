import type { FederatedPointerEvent } from "pixi.js";

export type PointerHandler = (e: FederatedPointerEvent) => void;

interface StageWithEvents {
  on: (event: string, fn: PointerHandler) => void;
  off?: (event: string, fn: PointerHandler) => void;
  removeListener?: (event: string, fn: PointerHandler) => void;
}

export function setupPointerEvents(
  stage: StageWithEvents,
  handlers: { down?: PointerHandler; up?: PointerHandler; move?: PointerHandler }
): () => void {
  if (handlers.down) stage.on("pointerdown", handlers.down);
  if (handlers.up) stage.on("pointerup", handlers.up);
  if (handlers.move) stage.on("pointermove", handlers.move);
  const unsub = (e: string, fn: PointerHandler) => {
    if (stage.off) stage.off(e, fn);
    else if (stage.removeListener) stage.removeListener(e, fn);
  };
  return () => {
    if (handlers.down) unsub("pointerdown", handlers.down);
    if (handlers.up) unsub("pointerup", handlers.up);
    if (handlers.move) unsub("pointermove", handlers.move);
  };
}
