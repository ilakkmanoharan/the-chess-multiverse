import { GameCanvas } from "./GameCanvas.js";
import { HUD } from "./HUD.js";
import { GameEndOverlay } from "./GameEndOverlay.js";
import { TransitionOverlay } from "../features/transition/TransitionOverlay.js";
import { useTransitionState } from "../features/transition/useTransitionState.js";
import { useGameStore } from "../stores/game-store.js";
import { useNavigate } from "react-router-dom";

export function GameView() {
  const { isTransitioning } = useTransitionState();
  const status = useGameStore((s) => s.status);
  const setStatus = useGameStore((s) => s.setStatus);
  const navigate = useNavigate();

  const gameEndReason =
    status === "checkmate" ? "checkmate" : status === "stalemate" ? "stalemate" : null;

  return (
    <div className="flex flex-col h-full relative">
      <TransitionOverlay visible={isTransitioning} />
      {gameEndReason && (
        <GameEndOverlay
          reason={gameEndReason}
          onClose={() => setStatus(null)}
          onNewGame={() => {
            setStatus(null);
            navigate("/lobby");
          }}
        />
      )}
      <HUD />
      <div className="flex-1 min-h-0">
        <GameCanvas />
      </div>
    </div>
  );
}
