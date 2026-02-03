import type { CameraState } from "./camera.js";
import { ZOOM_MIN, ZOOM_MAX } from "./constants.js";

/**
 * Apply wheel delta to camera scale (zoom).
 * container is the view container that gets scale updated via setView elsewhere.
 */
export function handleWheel(
  _container: unknown,
  camera: CameraState,
  delta: number
): CameraState {
  const factor = delta > 0 ? 1.1 : 1 / 1.1;
  const nextScale = Math.max(ZOOM_MIN, Math.min(ZOOM_MAX, camera.scale * factor));
  return { ...camera, scale: nextScale };
}
