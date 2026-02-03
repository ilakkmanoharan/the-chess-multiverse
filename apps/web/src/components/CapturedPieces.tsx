import { useCapturedStore } from "../stores/captured-store.js";
import { getPieceSymbol } from "../assets/piece-symbols.js";

export function CapturedPieces() {
  const capturedWhite = useCapturedStore((s) => s.capturedWhite);
  const capturedBlack = useCapturedStore((s) => s.capturedBlack);

  return (
    <div className="flex gap-4 text-sm">
      <div className="flex items-center gap-1" aria-label="Captured by Black">
        <span className="text-gray-500">W:</span>
        {capturedWhite.length === 0 ? (
          <span className="text-gray-400">—</span>
        ) : (
          <span className="flex gap-0.5">
            {capturedWhite.map((p, i) => (
              <span key={i} title={`${p.color} ${p.type}`}>
                {getPieceSymbol(p.color, p.type)}
              </span>
            ))}
          </span>
        )}
      </div>
      <div className="flex items-center gap-1" aria-label="Captured by White">
        <span className="text-gray-500">B:</span>
        {capturedBlack.length === 0 ? (
          <span className="text-gray-400">—</span>
        ) : (
          <span className="flex gap-0.5">
            {capturedBlack.map((p, i) => (
              <span key={i} title={`${p.color} ${p.type}`}>
                {getPieceSymbol(p.color, p.type)}
              </span>
            ))}
          </span>
        )}
      </div>
    </div>
  );
}
