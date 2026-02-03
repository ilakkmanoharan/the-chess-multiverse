/**
 * Renders one board at world position (wx, wy).
 */

import { useEffect, useRef } from "react";
import { Container } from "pixi.js";
import { createBoardGraphics } from "./createBoardGraphics.js";
import { TILE_SIZE } from "./constants.js";
import { THEME_COLORS } from "./colors.js";
import type { Application } from "pixi.js";

interface BoardLayerProps {
  app: Application | null;
  parentContainer?: Container | null;
  wx: number;
  wy: number;
  themeId?: string;
}

export function BoardLayer({ app, parentContainer, wx, wy, themeId }: BoardLayerProps) {
  const containerRef = useRef<Container | null>(null);

  useEffect(() => {
    if (!app) return;
    const parent = parentContainer ?? app.stage;
    const theme = themeId ? THEME_COLORS[themeId] : undefined;
    const board = createBoardGraphics(theme, themeId === "current");
    const container = new Container();
    container.x = wx * TILE_SIZE * 8;
    container.y = wy * TILE_SIZE * 8;
    container.addChild(board);
    containerRef.current = container;
    parent.addChild(container);
    return () => {
      container.destroy({ children: true });
      containerRef.current = null;
    };
  }, [app, parentContainer, wx, wy, themeId]);

  return null;
}
