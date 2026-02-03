import type { CameraState } from "./camera.js";

/**
 * Update camera from pan (drag) delta.
 * dragStart and current are screen coordinates.
 */
export function handlePan(
  camera: CameraState,
  dragStart: { x: number; y: number },
  current: { x: number; y: number }
): CameraState {
  const dx = current.x - dragStart.x;
  const dy = current.y - dragStart.y;
  return {
    ...camera,
    x: camera.x + dx,
    y: camera.y + dy,
  };
}
