import { PixiAppWithWorld } from "../pixi/PixiAppWithWorld.js";
import { useGameStore } from "../stores/game-store.js";
import { useBoardStore } from "../stores/board-store.js";
import { useBoardMoveInput } from "../hooks/useBoardMoveInput.js";
import { PiecePromotionModal } from "./PiecePromotionModal.js";

export function GameCanvas() {
  const position = useGameStore((s) => s.position);
  const boardId = useGameStore((s) => s.currentBoardId);
  const boardPositions = useBoardStore((s) => s.neighborBoards);

  const {
    onTileClick,
    pendingPromotion,
    onPromotionChoose,
    onPromotionCancel,
    color,
  } = useBoardMoveInput();

  return (
    <div className="w-full h-full relative">
      <PixiAppWithWorld
        position={position}
        boardId={boardId}
        boardPositions={boardPositions}
        onTileClick={onTileClick}
      />
      {pendingPromotion && color && (
        <PiecePromotionModal
          color={color}
          onChoose={onPromotionChoose}
          onCancel={onPromotionCancel}
        />
      )}
    </div>
  );
}
