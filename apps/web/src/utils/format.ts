export function formatBoardId(id: string | null): string {
  return id ?? "—";
}

export function formatTurn(turn: "white" | "black"): string {
  return turn === "white" ? "White" : "Black";
}
