/**
 * Board move input: selection, legal moves, promotion modal, sendMove.
 * Returns handler for tile clicks and state for promotion modal.
 */

import { useState, useCallback, useMemo } from "react";
import { useGameStore } from "../stores/game-store.js";
import { useSessionStore } from "../stores/session-store.js";
import { useLegalMoves } from "./useLegalMoves.js";
import { useSendMove } from "./useSendMove.js";

type PromotionPiece = "queen" | "rook" | "bishop" | "knight";

export function useBoardMoveInput() {
  const position = useGameStore((s) => s.position);
  const turn = useGameStore((s) => s.turn);
  const currentBoardId = useGameStore((s) => s.currentBoardId);
  const color = useSessionStore((s) => s.color);
  const sendMove = useSendMove();

  const [selected, setSelected] = useState<{ file: number; rank: number } | null>(null);
  const [pendingPromotion, setPendingPromotion] = useState<{
    from: { file: number; rank: number };
    to: { file: number; rank: number };
  } | null>(null);

  const legalMoves = useLegalMoves(position, turn);

  const legalTargetsFromSelected = useMemo(() => {
    if (!selected) return [];
    return legalMoves.filter(
      (m) => m.from.file === selected.file && m.from.rank === selected.rank
    );
  }, [selected, legalMoves]);

  const isOurTurn = color !== undefined && turn === color;

  const onTileClick = useCallback(
    (tile: { file: number; rank: number }) => {
      if (!currentBoardId || !isOurTurn) return;

      const key = `${tile.file},${tile.rank}`;
      const piece = position.get(key);

      if (!selected) {
        if (piece && piece.color === color) {
          setSelected(tile);
        }
        return;
      }

      if (selected.file === tile.file && selected.rank === tile.rank) {
        setSelected(null);
        return;
      }

      const matchingMoves = legalMoves.filter(
        (m) =>
          m.from.file === selected.file &&
          m.from.rank === selected.rank &&
          m.to.file === tile.file &&
          m.to.rank === tile.rank
      );

      if (matchingMoves.length === 0) {
        if (piece && piece.color === color) {
          setSelected(tile);
        } else {
          setSelected(null);
        }
        return;
      }

      const needsPromotion = matchingMoves.some((m) => m.promotion != null);
      if (needsPromotion) {
        setPendingPromotion({ from: selected, to: tile });
        setSelected(null);
        return;
      }

      const move = matchingMoves[0];
      sendMove(move.from, move.to, move.promotion);
      setSelected(null);
    },
    [currentBoardId, isOurTurn, color, selected, position, legalMoves, sendMove]
  );

  const onPromotionChoose = useCallback(
    (piece: PromotionPiece) => {
      if (!pendingPromotion) return;
      sendMove(pendingPromotion.from, pendingPromotion.to, piece);
      setPendingPromotion(null);
    },
    [pendingPromotion, sendMove]
  );

  const onPromotionCancel = useCallback(() => {
    setPendingPromotion(null);
  }, []);

  return {
    onTileClick,
    selected,
    legalTargetsFromSelected,
    pendingPromotion,
    onPromotionChoose,
    onPromotionCancel,
    isOurTurn,
    color,
  };
}
