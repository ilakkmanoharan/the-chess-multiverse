import { useMemo } from "react";
import { getLegalMovesFiltered } from "shared";
import type { Piece } from "shared";

/**
 * Get legal moves for the current position and turn (check-aware).
 */
export function useLegalMoves(
  position: Map<string, Piece>,
  turn: "white" | "black"
): Array<{
  from: { file: number; rank: number };
  to: { file: number; rank: number };
  promotion?: "queen" | "rook" | "bishop" | "knight";
}> {
  return useMemo(() => getLegalMovesFiltered(position, turn), [position, turn]);
}
