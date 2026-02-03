import type { ReactNode } from "react";

interface BoardOverlayProps {
  onTileClick?: (file: number, rank: number) => void;
  children?: ReactNode;
  className?: string;
}

/**
 * Overlay for click handling; pass tile (file, rank) to parent.
 * Parent should attach click handler that uses getTileFromEvent or similar.
 */
export function BoardOverlay({ onTileClick, children, className }: BoardOverlayProps) {
  return (
    <div
      className={className}
      role="presentation"
      onClick={(e) => {
        const target = e.target as HTMLElement;
        const dataFile = target.closest("[data-file][data-rank]")?.getAttribute("data-file");
        const dataRank = target.closest("[data-file][data-rank]")?.getAttribute("data-rank");
        if (dataFile != null && dataRank != null && onTileClick) {
          onTileClick(Number(dataFile), Number(dataRank));
        }
      }}
    >
      {children}
    </div>
  );
}
