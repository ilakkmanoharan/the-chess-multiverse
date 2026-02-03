import { describe, it, expect } from "vitest";
import {
  isInCheck,
  getLegalMovesFiltered,
  isCheckmate,
  isStalemate,
  getGameStatusAfterMove,
} from "../chess/check.js";
import { setPiece } from "../chess/position.js";

describe("check", () => {
  it("isInCheck returns false for initial position", () => {
    let position = new Map();
    position = setPiece(position, 4, 0, { type: "king", color: "white" });
    position = setPiece(position, 4, 7, { type: "king", color: "black" });
    expect(isInCheck(position, "white")).toBe(false);
    expect(isInCheck(position, "black")).toBe(false);
  });

  it("isInCheck returns true when king is attacked", () => {
    let position = new Map();
    position = setPiece(position, 4, 0, { type: "king", color: "white" });
    position = setPiece(position, 4, 2, { type: "rook", color: "black" });
    expect(isInCheck(position, "white")).toBe(true);
  });

  it("getLegalMovesFiltered excludes moves that leave king in check", () => {
    let position = new Map();
    position = setPiece(position, 4, 0, { type: "king", color: "white" });
    position = setPiece(position, 4, 2, { type: "rook", color: "black" });
    position = setPiece(position, 3, 0, { type: "rook", color: "white" });
    const moves = getLegalMovesFiltered(position, "white");
    const kingMoves = moves.filter((m) => m.from.file === 4 && m.from.rank === 0);
    expect(kingMoves.length).toBeLessThanOrEqual(3);
  });

  it("isCheckmate returns false for non-checkmate position", () => {
    let position = new Map();
    position = setPiece(position, 4, 0, { type: "king", color: "white" });
    position = setPiece(position, 4, 7, { type: "king", color: "black" });
    expect(isCheckmate(position, "white")).toBe(false);
  });

  it("isStalemate returns true when no legal moves and not in check", () => {
    let position = new Map();
    position = setPiece(position, 0, 7, { type: "king", color: "white" });
    position = setPiece(position, 1, 5, { type: "queen", color: "black" });
    position = setPiece(position, 2, 7, { type: "king", color: "black" });
    expect(isInCheck(position, "white")).toBe(false);
    expect(isStalemate(position, "white")).toBe(true);
  });

  it("getGameStatusAfterMove returns active for non-terminal position", () => {
    let position = new Map();
    position = setPiece(position, 4, 0, { type: "king", color: "white" });
    position = setPiece(position, 4, 7, { type: "king", color: "black" });
    expect(getGameStatusAfterMove(position, "black")).toBe("active");
  });
});
