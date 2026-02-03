/**
 * PixiApp + World + camera. Receives position and boardId from store.
 */

import { useRef, useEffect, useState, useCallback } from "react";
import { Application, Container } from "pixi.js";
import { PixiAppProvider } from "./context.js";
import { World } from "./World.js";
import { usePixiCamera } from "../hooks/usePixiCamera.js";
import { enableStageInteraction } from "./InteractionManager.js";
import { setupPointerEvents } from "./input/pointer.js";
import type { Piece } from "shared";

interface PixiAppWithWorldProps {
  position: Map<string, Piece>;
  boardId: string | null;
  boardPositions?: Map<string, Map<string, Piece>>;
}

export function PixiAppWithWorld({
  position,
  boardId,
  boardPositions,
}: PixiAppWithWorldProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [app, setApp] = useState<Application | null>(null);
  const [worldContainer, setWorldContainer] = useState<Container | null>(null);

  const { zoom, startPan, updatePan, endPan } = usePixiCamera(worldContainer);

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
      down: (e) => startPan(e.global.x, e.global.y),
      up: () => endPan(),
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
        </PixiAppProvider>
      )}
    </div>
  );
}
