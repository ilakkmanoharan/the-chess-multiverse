import { useLayoutEffect, useRef } from "react";
import { Container } from "pixi.js";
import { usePixi } from "./context.js";
import { createBoardGraphics } from "./createBoardGraphics.js";
import { TILE_SIZE } from "./constants.js";

interface BoardSpriteProps {
  wx: number;
  wy: number;
  theme?: { light: number; dark: number };
  isCurrent?: boolean;
}

export function BoardSprite({ wx, wy, theme }: BoardSpriteProps) {
  const app = usePixi();
  const containerRef = useRef<Container | null>(null);

  useLayoutEffect(() => {
    if (!app) return;
    const container = new Container();
    container.position.set(wx * TILE_SIZE * 8, wy * TILE_SIZE * 8);
    const board = createBoardGraphics(theme);
    container.addChild(board);
    containerRef.current = container;
    app.stage.addChild(container);
    return () => {
      container.destroy({ children: true });
      containerRef.current = null;
    };
  }, [app, wx, wy, theme]);

  return null;
}
