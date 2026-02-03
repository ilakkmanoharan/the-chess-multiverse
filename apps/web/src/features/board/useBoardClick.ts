import { useCallback, useRef, useEffect } from "react";

/**
 * Attach click handler to canvas element; callback receives (file, rank) if click is on a tile.
 * For Pixi-based boards, use useBoardInput with stage instead.
 */
export function useBoardClick(
  canvasRef: React.RefObject<HTMLDivElement | null>,
  onTileClick: (file: number, rank: number) => void
) {
  const onTileClickRef = useRef(onTileClick);
  onTileClickRef.current = onTileClick;

  const handleClick = useCallback((e: MouseEvent) => {
    const el = canvasRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const tileSize = rect.width / 8;
    const file = Math.floor(x / tileSize);
    const rank = 7 - Math.floor(y / tileSize);
    if (file >= 0 && file < 8 && rank >= 0 && rank < 8) {
      onTileClickRef.current(file, rank);
    }
  }, [canvasRef]);

  useEffect(() => {
    const el = canvasRef.current;
    if (!el) return;
    el.addEventListener("click", handleClick);
    return () => el.removeEventListener("click", handleClick);
  }, [canvasRef, handleClick]);
}
