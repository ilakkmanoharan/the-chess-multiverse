import { useCallback } from "react";
import { useGameConnection } from "../contexts/useGameConnection.js";
import { useGameStore } from "../stores/game-store.js";

export function useSendMove() {
  const conn = useGameConnection();
  const currentBoardId = useGameStore((s) => s.currentBoardId);

  const sendMove = useCallback(
    (from: { file: number; rank: number }, to: { file: number; rank: number }, promotion?: "queen" | "rook" | "bishop" | "knight") => {
      if (!currentBoardId || !conn) return;
      conn.sendMove(currentBoardId, { from, to, promotion });
    },
    [currentBoardId, conn]
  );

  return sendMove;
}
