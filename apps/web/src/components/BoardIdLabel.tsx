import { useGameState } from "../hooks/use-game-state.js";

export function BoardIdLabel() {
  const { currentBoardId } = useGameState();
  return (
    <span className="text-sm text-gray-600">
      Board: {currentBoardId ?? "—"}
    </span>
  );
}
