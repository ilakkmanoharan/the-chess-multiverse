/**
 * PixiApp + World + camera. Receives position and boardId from store.
 */

import { useRef, useEffect, useState, useCallback } from "react";
import { Application, Container } from "pixi.js";
import { PixiAppProvider } from "./context.js";
import { World } from "./World.js";
import { MoveAnimationLayer } from "./MoveAnimationLayer.js";
import { usePixiCamera } from "../hooks/usePixiCamera.js";
import { enableStageInteraction } from "./InteractionManager.js";
import { setupPointerEvents } from "./input/pointer.js";
import { createCameraState } from "./camera.js";
import { BOARD_PIXELS } from "./constants.js";
import { getTileAtScreenForBoardId } from "./input/hit-test.js";
import type { Piece } from "shared";

const CURRENT_BOARD_CENTER = BOARD_PIXELS / 2;
const CLICK_MAX_MOVE = 8;

interface PixiAppWithWorldProps {
  position: Map<string, Piece>;
  boardId: string | null;
  boardPositions?: Map<string, Map<string, Piece>>;
  onTileClick?: (tile: { file: number; rank: number }) => void;
}

export function PixiAppWithWorld({
  position,
  boardId,
  boardPositions,
  onTileClick,
}: PixiAppWithWorldProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [app, setApp] = useState<Application | null>(null);
  const [worldContainer, setWorldContainer] = useState<Container | null>(null);
  const pointerDownRef = useRef<{ x: number; y: number } | null>(null);

  const { zoom, startPan, updatePan, endPan, setCamera, camera } = usePixiCamera(worldContainer);
  const cameraRef = useRef(camera);
  cameraRef.current = camera;
  const onTileClickRef = useRef(onTileClick);
  onTileClickRef.current = onTileClick;
  const boardIdRef = useRef(boardId);
  boardIdRef.current = boardId;

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !worldContainer) return;
    let done = false;
    const centerCurrentBoard = () => {
      if (done) return;
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (w > 0 && h > 0) {
        done = true;
        setCamera(
          createCameraState(
            w / 2 - CURRENT_BOARD_CENTER,
            h / 2 - CURRENT_BOARD_CENTER,
            1
          )
        );
      }
    };
    centerCurrentBoard();
    const ro = new ResizeObserver(centerCurrentBoard);
    ro.observe(el);
    return () => ro.disconnect();
  }, [worldContainer, setCamera]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const application = new Application({
      resizeTo: container,
      background: 0x1a1a2e,
    });
    const world = new Container();
    application.stage.addChild(world);
    enableStageInteraction(application);
    setApp(application);
    setWorldContainer(world);
    container.appendChild(application.view as HTMLCanvasElement);
    return () => {
      application.destroy(true, { children: true });
      setApp(null);
      setWorldContainer(null);
    };
  }, []);

  const onWheel = useCallback(
    (e: WheelEvent) => {
      e.preventDefault();
      zoom(e.deltaY);
    },
    [zoom]
  );

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    container.addEventListener("wheel", onWheel, { passive: false });
    return () => container.removeEventListener("wheel", onWheel);
  }, [onWheel]);

  useEffect(() => {
    if (!app) return;
    const cleanup = setupPointerEvents(app.stage, {
      down: (e) => {
        pointerDownRef.current = { x: e.global.x, y: e.global.y };
        startPan(e.global.x, e.global.y);
      },
      up: (e) => {
        const down = pointerDownRef.current;
        pointerDownRef.current = null;
        endPan();
        if (
          down &&
          onTileClickRef.current &&
          boardIdRef.current &&
          Math.hypot(e.global.x - down.x, e.global.y - down.y) < CLICK_MAX_MOVE
        ) {
          const tile = getTileAtScreenForBoardId(
            down.x,
            down.y,
            cameraRef.current,
            boardIdRef.current
          );
          if (tile) onTileClickRef.current(tile);
        }
      },
      move: (e) => updatePan(e.global.x, e.global.y),
    });
    return cleanup;
  }, [app, startPan, updatePan, endPan]);

  return (
    <div ref={containerRef} className="w-full h-full min-h-[400px] relative">
      {app && worldContainer && (
        <PixiAppProvider app={app}>
          <World
            app={app}
            worldContainer={worldContainer}
            currentBoardId={boardId}
            position={position}
            boardPositions={boardPositions}
          />
          <MoveAnimationLayer app={app} worldContainer={worldContainer} />
        </PixiAppProvider>
      )}
    </div>
  );
}
