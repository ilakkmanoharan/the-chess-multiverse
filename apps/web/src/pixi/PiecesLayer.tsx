/**
 * Renders pieces for one board from position Map.
 */

import { useEffect, useRef } from "react";
import { Container } from "pixi.js";
import { createPieceGraphics } from "./createPieceGraphics.js";
import { TILE_SIZE } from "./constants.js";
import { tileToPixels } from "./coords.js";
import type { Piece } from "shared";
import type { Application } from "pixi.js";

interface PiecesLayerProps {
  app: Application | null;
  parentContainer?: Container | null;
  wx: number;
  wy: number;
  position: Map<string, Piece>;
}

export function PiecesLayer({ app, parentContainer, wx, wy, position }: PiecesLayerProps) {
  const containerRef = useRef<Container | null>(null);

  useEffect(() => {
    if (!app) return;
    const parent = parentContainer ?? app.stage;
    const container = new Container();
    container.x = wx * TILE_SIZE * 8;
    container.y = wy * TILE_SIZE * 8;
    position.forEach((piece, key) => {
      const [f, r] = key.split(",").map(Number);
      const { x, y } = tileToPixels(f, r);
      const g = createPieceGraphics(piece, TILE_SIZE);
      g.x = x;
      g.y = y;
      container.addChild(g);
    });
    containerRef.current = container;
    parent.addChild(container);
    return () => {
      container.destroy({ children: true });
      containerRef.current = null;
    };
  }, [app, parentContainer, wx, wy, position]);

  return null;
}
