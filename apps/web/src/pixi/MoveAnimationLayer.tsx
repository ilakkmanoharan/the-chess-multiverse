/**
 * When a move is pending (from move_applied), animates a piece from -> to,
 * then applies the move to the store and clears pending.
 */

import { useEffect, useRef } from "react";
import { Container } from "pixi.js";
import { useMoveAnimationStore } from "../stores/move-animation-store.js";
import { useGameStore } from "../stores/game-store.js";
import { dispatchMoveApplied } from "../stores/actions.js";
import { createPieceMoveAnimation } from "./animations/piece-move.js";
import { createPieceGraphics } from "./createPieceGraphics.js";
import { TILE_SIZE } from "./constants.js";
import { tileToPixels } from "./coords.js";
import type { Application } from "pixi.js";

const MOVE_ANIMATION_MS = 280;

function parseBoardId(id: string): { wx: number; wy: number } {
  const [wx, wy] = id.split(",").map(Number);
  return { wx: wx ?? 0, wy: wy ?? 0 };
}

interface MoveAnimationLayerProps {
  app: Application | null;
  worldContainer: Container | null;
}

export function MoveAnimationLayer({ app, worldContainer }: MoveAnimationLayerProps) {
  const pending = useMoveAnimationStore((s) => s.pending);
  const clearPending = useMoveAnimationStore((s) => s.clearPending);
  const position = useGameStore((s) => s.position);
  const containerRef = useRef<Container | null>(null);

  useEffect(() => {
    if (!app || !worldContainer || !pending) return;

    const piece = position.get(`${pending.move.from.file},${pending.move.from.rank}`);
    if (!piece) {
      dispatchMoveApplied(pending.boardId, pending.move, pending.status);
      clearPending();
      return;
    }

    const { wx, wy } = parseBoardId(pending.boardId);
    const boardOffsetX = wx * TILE_SIZE * 8;
    const boardOffsetY = wy * TILE_SIZE * 8;

    const boardContainer = new Container();
    boardContainer.x = boardOffsetX;
    boardContainer.y = boardOffsetY;

    const pieceContainer = createPieceGraphics(piece, TILE_SIZE);
    const start = tileToPixels(pending.move.from.file, pending.move.from.rank);
    pieceContainer.x = start.x;
    pieceContainer.y = start.y;
    boardContainer.addChild(pieceContainer);
    worldContainer.addChild(boardContainer);
    containerRef.current = boardContainer;

    const update = createPieceMoveAnimation(
      pieceContainer,
      pending.move.from,
      pending.move.to,
      MOVE_ANIMATION_MS
    );

    const tickerFn = (): void => {
      const deltaMs = app.ticker.deltaMS;
      const done = update(deltaMs);
      if (done) {
        app.ticker.remove(tickerFn);
        worldContainer.removeChild(boardContainer);
        boardContainer.destroy({ children: true });
        containerRef.current = null;
        dispatchMoveApplied(pending.boardId, pending.move, pending.status);
        clearPending();
      }
    };
    app.ticker.add(tickerFn);

    return () => {
      if (containerRef.current && worldContainer.children.includes(containerRef.current)) {
        app.ticker.remove(tickerFn);
        worldContainer.removeChild(boardContainer);
        boardContainer.destroy({ children: true });
      }
    };
  }, [app, worldContainer, pending, position, clearPending]);

  return null;
}
