import { pixelsToTile } from "../coords.js";
import type { CameraState } from "../camera.js";
import { screenToWorld } from "../camera-utils.js";
import { TILE_SIZE } from "../constants.js";

export function getTileAtScreen(
  screenX: number,
  screenY: number,
  camera: CameraState,
  boardWx: number,
  boardWy: number
): { file: number; rank: number } | null {
  const world = screenToWorld(screenX, screenY, camera);
  const localX = world.x - boardWx * TILE_SIZE * 8;
  const localY = world.y - boardWy * TILE_SIZE * 8;
  return pixelsToTile(localX, localY);
}

/** Get tile at screen coordinates for a board by id (e.g. "0,0"). */
export function getTileAtScreenForBoardId(
  screenX: number,
  screenY: number,
  camera: CameraState,
  boardId: string
): { file: number; rank: number } | null {
  const [wx, wy] = boardId.split(",").map(Number);
  return getTileAtScreen(screenX, screenY, camera, wx ?? 0, wy ?? 0);
}
