import { useEffect, useRef } from "react";
import { getTileAtScreenForBoardId } from "../pixi/input/hit-test.js";
import type { CameraState } from "../pixi/camera.js";

type Tile = { file: number; rank: number };

/**
 * Set up board tile click handling. Call with getCamera() to get latest camera.
 */
export function useBoardInput(
  app: { stage: { on: (e: string, fn: (ev: unknown) => void) => void; removeListener?: (e: string, fn: (ev: unknown) => void) => void } } | null,
  boardId: string | null,
  getCamera: () => CameraState,
  onTileClick: (tile: Tile) => void
) {
  const getCameraRef = useRef(getCamera);
  const onTileClickRef = useRef(onTileClick);
  getCameraRef.current = getCamera;
  onTileClickRef.current = onTileClick;

  useEffect(() => {
    if (!app || !boardId) return;
    const handler = (ev: unknown) => {
      const e = ev as { global: { x: number; y: number } };
      const camera = getCameraRef.current();
      const tile = getTileAtScreenForBoardId(
        e.global.x,
        e.global.y,
        camera,
        boardId
      );
      if (tile) onTileClickRef.current(tile);
    };
    app.stage.on("pointerdown", handler);
    return () => {
      if (typeof app.stage.removeListener === "function") {
        app.stage.removeListener("pointerdown", handler);
      }
    };
  }, [app, boardId]);
}
