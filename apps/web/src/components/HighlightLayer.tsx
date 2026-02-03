interface HighlightLayerProps {
  selectedSquare: { file: number; rank: number } | null;
  legalSquares: Array<{ file: number; rank: number }>;
  tileSize: number;
  className?: string;
}

/**
 * Renders selected square and legal move squares as overlay divs.
 * For Pixi, this would be a separate graphics layer; here we use CSS overlay.
 */
export function HighlightLayer({
  selectedSquare,
  legalSquares,
  tileSize,
  className,
}: HighlightLayerProps) {
  return (
    <div className={className} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      {selectedSquare && (
        <div
          style={{
            position: "absolute",
            left: selectedSquare.file * tileSize,
            top: (7 - selectedSquare.rank) * tileSize,
            width: tileSize,
            height: tileSize,
            backgroundColor: "rgba(255, 255, 0, 0.4)",
            border: "2px solid rgba(200, 200, 0, 0.8)",
          }}
        />
      )}
      {legalSquares.map(({ file, rank }) => (
        <div
          key={`${file},${rank}`}
          style={{
            position: "absolute",
            left: file * tileSize,
            top: (7 - rank) * tileSize,
            width: tileSize,
            height: tileSize,
            backgroundColor: "rgba(0, 200, 0, 0.25)",
            borderRadius: "50%",
          }}
        />
      ))}
    </div>
  );
}
