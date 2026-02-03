import { cn } from "../utils/cn.js";
import { getPieceSymbol } from "../assets/piece-symbols.js";

type PromotionPiece = "queen" | "rook" | "bishop" | "knight";

interface PiecePromotionModalProps {
  color: "white" | "black";
  onChoose: (piece: PromotionPiece) => void;
  onCancel?: () => void;
  className?: string;
}

const PIECES: PromotionPiece[] = ["queen", "rook", "bishop", "knight"];

export function PiecePromotionModal({
  color,
  onChoose,
  onCancel,
  className,
}: PiecePromotionModalProps) {
  return (
    <div
      className={cn(
        "fixed inset-0 flex items-center justify-center bg-black/50 z-50",
        className
      )}
      role="dialog"
      aria-label="Choose promotion piece"
    >
      <div className="bg-white rounded-lg shadow-xl p-4 flex gap-2">
        {PIECES.map((piece) => (
          <button
            key={piece}
            type="button"
            className="w-12 h-12 text-2xl flex items-center justify-center border rounded hover:bg-gray-100"
            onClick={() => onChoose(piece)}
            aria-label={`Promote to ${piece}`}
          >
            {getPieceSymbol(color, piece)}
          </button>
        ))}
        {onCancel && (
          <button
            type="button"
            className="px-3 border rounded hover:bg-gray-100"
            onClick={onCancel}
          >
            Cancel
          </button>
        )}
      </div>
    </div>
  );
}
