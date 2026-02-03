import { useBoardNav } from "../hooks/useBoardNav.js";
import { useGameStore } from "../stores/game-store.js";
import { formatBoardId } from "../utils/format.js";

export function BoardNav() {
  const boardId = useGameStore((s) => s.currentBoardId);
  const { goNorth, goSouth, goEast, goWest } = useBoardNav();

  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-gray-600">Board: {formatBoardId(boardId)}</span>
      <div className="flex gap-1">
        <button
          type="button"
          className="px-2 py-0.5 text-xs border rounded hover:bg-gray-100"
          onClick={goNorth}
          aria-label="Go north"
        >
          ↑
        </button>
        <button
          type="button"
          className="px-2 py-0.5 text-xs border rounded hover:bg-gray-100"
          onClick={goSouth}
          aria-label="Go south"
        >
          ↓
        </button>
        <button
          type="button"
          className="px-2 py-0.5 text-xs border rounded hover:bg-gray-100"
          onClick={goEast}
          aria-label="Go east"
        >
          →
        </button>
        <button
          type="button"
          className="px-2 py-0.5 text-xs border rounded hover:bg-gray-100"
          onClick={goWest}
          aria-label="Go west"
        >
          ←
        </button>
      </div>
    </div>
  );
}
