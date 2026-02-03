import { useGameState } from "../hooks/use-game-state.js";
import { useSession } from "../hooks/use-session.js";

export function TurnIndicator() {
  const { turn } = useGameState();
  const { color } = useSession();
  const isMyTurn = color && turn === color;
  return (
    <span className="text-sm font-medium">
      {isMyTurn ? "Your turn" : "Opponent's turn"}
    </span>
  );
}
