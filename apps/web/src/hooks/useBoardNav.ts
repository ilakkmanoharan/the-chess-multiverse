import { useCallback } from "react";
import { useGameStore } from "../stores/game-store.js";

function parseBoardId(id: string): { wx: number; wy: number } {
  const [wx, wy] = id.split(",").map(Number);
  return { wx: wx ?? 0, wy: wy ?? 0 };
}

function boardIdString(wx: number, wy: number): string {
  return `${wx},${wy}`;
}

/**
 * Navigate to neighbor boards by setting currentBoardId.
 */
export function useBoardNav() {
  const currentBoardId = useGameStore((s) => s.currentBoardId);
  const setCurrentBoardId = useGameStore((s) => s.setCurrentBoardId);

  const goNorth = useCallback(() => {
    if (!currentBoardId) return;
    const { wx, wy } = parseBoardId(currentBoardId);
    setCurrentBoardId(boardIdString(wx, wy + 1));
  }, [currentBoardId, setCurrentBoardId]);

  const goSouth = useCallback(() => {
    if (!currentBoardId) return;
    const { wx, wy } = parseBoardId(currentBoardId);
    setCurrentBoardId(boardIdString(wx, wy - 1));
  }, [currentBoardId, setCurrentBoardId]);

  const goEast = useCallback(() => {
    if (!currentBoardId) return;
    const { wx, wy } = parseBoardId(currentBoardId);
    setCurrentBoardId(boardIdString(wx + 1, wy));
  }, [currentBoardId, setCurrentBoardId]);

  const goWest = useCallback(() => {
    if (!currentBoardId) return;
    const { wx, wy } = parseBoardId(currentBoardId);
    setCurrentBoardId(boardIdString(wx - 1, wy));
  }, [currentBoardId, setCurrentBoardId]);

  return { goNorth, goSouth, goEast, goWest };
}
