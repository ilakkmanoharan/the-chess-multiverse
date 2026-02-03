const FILES = "abcdefgh";
const RANKS = "12345678";

export function squareToNotation(file: number, rank: number): string {
  if (file < 0 || file > 7 || rank < 0 || rank > 7) return "";
  return FILES[file]! + RANKS[rank]!;
}

export function moveToNotation(move: {
  from: { file: number; rank: number };
  to: { file: number; rank: number };
  promotion?: string;
}): string {
  const from = squareToNotation(move.from.file, move.from.rank);
  const to = squareToNotation(move.to.file, move.to.rank);
  const promo = move.promotion ? `=${move.promotion[0]?.toUpperCase() ?? ""}` : "";
  return from + to + promo;
}
