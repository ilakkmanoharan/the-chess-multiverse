import { describe, it, expect } from "vitest";
import { getLegalMoves } from "../chess/legal.js";
import { setPiece } from "../chess/position.js";
import { standardStartingPosition } from "../board/standard-position.js";

describe("legal", () => {
  it("getLegalMoves returns moves for standard position (smoke)", () => {
    const position = standardStartingPosition();
    const moves = getLegalMoves(position, "white");
    expect(Array.isArray(moves)).toBe(true);
    expect(moves.length).toBeGreaterThan(0);
    expect(moves[0]).toHaveProperty("from");
    expect(moves[0]).toHaveProperty("to");
  });

  it("pawn on 7th rank has promotion moves with promotion field", () => {
    let position = new Map();
    position = setPiece(position, 4, 6, { type: "pawn", color: "white" });
    position = setPiece(position, 0, 0, { type: "king", color: "white" });
    position = setPiece(position, 7, 7, { type: "king", color: "black" });
    const moves = getLegalMoves(position, "white");
    const pawnToLastRank = moves.filter(
      (m) => m.from.file === 4 && m.from.rank === 6 && m.to.rank === 7
    );
    expect(pawnToLastRank.length).toBe(4);
    expect(pawnToLastRank.every((m) => m.promotion != null)).toBe(true);
    const types = new Set(pawnToLastRank.map((m) => m.promotion));
    expect(types).toEqual(new Set(["queen", "rook", "bishop", "knight"]));
  });
});
