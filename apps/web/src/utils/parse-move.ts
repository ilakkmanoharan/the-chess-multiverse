const FILES = "abcdefgh";
const RANKS = "12345678";

export interface ParsedMove {
  from: { file: number; rank: number };
  to: { file: number; rank: number };
  promotion?: "queen" | "rook" | "bishop" | "knight";
}

/**
 * Parse short algebraic move (e.g. "e2e4", "e7e8q") to move object.
 */
export function parseNotation(s: string): ParsedMove | null {
  const trimmed = s.trim().toLowerCase();
  if (trimmed.length < 4) return null;
  const fromFile = FILES.indexOf(trimmed[0]!);
  const fromRank = RANKS.indexOf(trimmed[1]!);
  const toFile = FILES.indexOf(trimmed[2]!);
  const toRank = RANKS.indexOf(trimmed[3]!);
  if (fromFile < 0 || fromRank < 0 || toFile < 0 || toRank < 0) return null;
  const promo = trimmed[4];
  const promotion =
    promo === "q"
      ? "queen"
      : promo === "r"
        ? "rook"
        : promo === "b"
          ? "bishop"
          : promo === "n"
            ? "knight"
            : undefined;
  return {
    from: { file: fromFile, rank: fromRank },
    to: { file: toFile, rank: toRank },
    promotion,
  };
}
