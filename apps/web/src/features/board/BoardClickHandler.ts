import { getTileAtScreenForBoardId } from "../../pixi/input/hit-test.js";
import type { CameraState } from "../../pixi/camera.js";

export interface BoardOffset {
  wx: number;
  wy: number;
}

/**
 * Get tile (file, rank) from a screen event using camera and board offset.
 */
export function getTileFromEvent(
  event: { clientX: number; clientY: number },
  camera: CameraState,
  _boardOffset: BoardOffset,
  boardId: string,
  canvasRect: DOMRect
): { file: number; rank: number } | null {
  const screenX = event.clientX - canvasRect.left;
  const screenY = event.clientY - canvasRect.top;
  return getTileAtScreenForBoardId(screenX, screenY, camera, boardId);
}
