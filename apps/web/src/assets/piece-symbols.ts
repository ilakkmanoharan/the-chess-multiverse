/**
 * Unicode symbols for pieces (fallback when no sprites).
 */

export const PIECE_SYMBOLS: Record<string, Record<string, string>> = {
  white: {
    king: "♔",
    queen: "♕",
    rook: "♖",
    bishop: "♗",
    knight: "♘",
    pawn: "♙",
  },
  black: {
    king: "♚",
    queen: "♛",
    rook: "♜",
    bishop: "♝",
    knight: "♞",
    pawn: "♟",
  },
};

export function getPieceSymbol(color: "white" | "black", type: string): string {
  return PIECE_SYMBOLS[color]?.[type] ?? "?";
}
