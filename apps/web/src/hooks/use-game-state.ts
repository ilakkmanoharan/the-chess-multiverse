/**
 * useGameState() → position, turn from gameStore.
 */

import { useGameStore } from "../stores/game-store.js";

export function useGameState() {
  const position = useGameStore((s) => s.position);
  const turn = useGameStore((s) => s.turn);
  const currentBoardId = useGameStore((s) => s.currentBoardId);
  return { position, turn, currentBoardId };
}
