import { cn } from "../utils/cn.js";

export type GameEndReason = "checkmate" | "stalemate";

interface GameEndOverlayProps {
  reason: GameEndReason;
  onNewGame?: () => void;
  onClose?: () => void;
  className?: string;
}

const MESSAGES: Record<GameEndReason, string> = {
  checkmate: "Checkmate! Game over.",
  stalemate: "Stalemate. Draw.",
};

export function GameEndOverlay({
  reason,
  onNewGame,
  onClose,
  className,
}: GameEndOverlayProps) {
  return (
    <div
      className={cn(
        "fixed inset-0 z-40 flex items-center justify-center bg-black/60",
        className
      )}
      role="dialog"
      aria-label="Game over"
    >
      <div className="bg-white rounded-lg shadow-xl p-6 max-w-sm text-center">
        <p className="text-lg font-medium text-gray-900 mb-4">
          {MESSAGES[reason]}
        </p>
        <div className="flex gap-2 justify-center flex-wrap">
          {onNewGame && (
            <button
              type="button"
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              onClick={onNewGame}
            >
              New game
            </button>
          )}
          {onClose && (
            <button
              type="button"
              className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-100"
              onClick={onClose}
            >
              Close
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
