import type { CameraState } from "./camera.js";

export function screenToWorld(
  screenX: number,
  screenY: number,
  camera: CameraState
): { x: number; y: number } {
  return {
    x: (screenX - camera.x) / camera.scale,
    y: (screenY - camera.y) / camera.scale,
  };
}

export function worldToScreen(
  worldX: number,
  worldY: number,
  camera: CameraState
): { x: number; y: number } {
  return {
    x: worldX * camera.scale + camera.x,
    y: worldY * camera.scale + camera.y,
  };
}
