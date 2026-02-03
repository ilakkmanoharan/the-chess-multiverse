/**
 * World: current board + 4 neighbors, camera.
 */

import { useMemo } from "react";
import { BoardLayer } from "./BoardLayer.js";
import { PiecesLayer } from "./PiecesLayer.js";
import type { Piece } from "shared";
import type { Application, Container } from "pixi.js";

const NEIGHBORS = [
  { wx: 0, wy: 0 },
  { wx: 1, wy: 0 },
  { wx: -1, wy: 0 },
  { wx: 0, wy: 1 },
  { wx: 0, wy: -1 },
];

interface WorldProps {
  app: Application | null;
  worldContainer?: Container | null;
  currentBoardId: string | null;
  position: Map<string, Piece>;
  boardPositions?: Map<string, Map<string, Piece>>;
}

function parseBoardId(id: string): { wx: number; wy: number } {
  const [wx, wy] = id.split(",").map(Number);
  return { wx: wx ?? 0, wy: wy ?? 0 };
}

export function World({ app, worldContainer, currentBoardId, position, boardPositions }: WorldProps) {
  const parent = worldContainer ?? app?.stage ?? null;
  const boards = useMemo(() => {
    if (currentBoardId) {
      const center = parseBoardId(currentBoardId);
      return [
        { ...center, isCurrent: true },
        { wx: center.wx + 1, wy: center.wy, isCurrent: false },
        { wx: center.wx - 1, wy: center.wy, isCurrent: false },
        { wx: center.wx, wy: center.wy + 1, isCurrent: false },
        { wx: center.wx, wy: center.wy - 1, isCurrent: false },
      ];
    }
    return NEIGHBORS.map((n) => ({ ...n, isCurrent: n.wx === 0 && n.wy === 0 }));
  }, [currentBoardId]);

  return (
    <>
      {boards.map((b) => (
        <BoardLayer
          key={`${b.wx},${b.wy}`}
          app={app}
          parentContainer={parent}
          wx={b.wx}
          wy={b.wy}
          themeId={b.isCurrent ? "current" : "neighbor"}
        />
      ))}
      {boards.map((b) => {
        const id = `${b.wx},${b.wy}`;
        const pos = (currentBoardId === id ? position : boardPositions?.get(id)) ?? new Map();
        return (
          <PiecesLayer
            key={`p-${id}`}
            app={app}
            parentContainer={parent}
            wx={b.wx}
            wy={b.wy}
            position={pos}
          />
        );
      })}
    </>
  );
}
