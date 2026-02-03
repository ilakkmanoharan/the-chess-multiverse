import type { CameraState } from "../camera.js";
import { ZOOM_MIN, ZOOM_MAX } from "../constants.js";

/**
 * Interpolate camera scale from current to target over duration.
 * Returns updated camera state; caller applies to container.
 */
export function interpolateCameraZoom(
  camera: CameraState,
  targetScale: number,
  elapsedMs: number,
  durationMs: number
): CameraState {
  const t = Math.min(1, elapsedMs / durationMs);
  const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  const scale = Math.max(
    ZOOM_MIN,
    Math.min(ZOOM_MAX, camera.scale + (targetScale - camera.scale) * eased)
  );
  return { ...camera, scale };
}
