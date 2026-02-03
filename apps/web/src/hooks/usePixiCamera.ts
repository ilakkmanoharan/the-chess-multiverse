import { useState, useCallback, useRef, useEffect } from "react";
import type { Container } from "pixi.js";
import { createCameraState, setView } from "../pixi/camera.js";
import { handleWheel } from "../pixi/zoom.js";
import { handlePan } from "../pixi/pan.js";
import type { CameraState } from "../pixi/camera.js";

export function usePixiCamera(container: Container | null) {
  const [camera, setCameraState] = useState<CameraState>(() =>
    createCameraState(0, 0, 1)
  );
  const dragStartRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (!container) return;
    setView(container, camera.x, camera.y, camera.scale);
  }, [container, camera.x, camera.y, camera.scale]);

  const setCamera = useCallback((c: CameraState) => setCameraState(c), []);

  const zoom = useCallback(
    (delta: number) => {
      setCameraState((prev) => handleWheel(null, prev, delta));
    },
    []
  );

  const pan = useCallback(
    (dragStart: { x: number; y: number }, current: { x: number; y: number }) => {
      setCameraState((prev) => handlePan(prev, dragStart, current));
    },
    []
  );

  const startPan = useCallback((screenX: number, screenY: number) => {
    dragStartRef.current = { x: screenX, y: screenY };
  }, []);

  const updatePan = useCallback((screenX: number, screenY: number) => {
    if (dragStartRef.current) {
      setCameraState((prev) =>
        handlePan(prev, dragStartRef.current!, { x: screenX, y: screenY })
      );
    }
  }, []);

  const endPan = useCallback(() => {
    dragStartRef.current = null;
  }, []);

  return {
    camera,
    setCamera,
    zoom,
    pan,
    startPan,
    updatePan,
    endPan,
  };
}
