import { PixiAppWithWorld } from "../pixi/PixiAppWithWorld.js";
import { useGameStore } from "../stores/game-store.js";
import { useBoardStore } from "../stores/board-store.js";

export function GameCanvas() {
  const position = useGameStore((s) => s.position);
  const boardId = useGameStore((s) => s.currentBoardId);
  const boardPositions = useBoardStore((s) => s.neighborBoards);

  return (
    <div className="w-full h-full">
      <PixiAppWithWorld
        position={position}
        boardId={boardId}
        boardPositions={boardPositions}
      />
    </div>
  );
}
