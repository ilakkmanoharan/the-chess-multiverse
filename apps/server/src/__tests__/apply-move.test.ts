import { describe, it, expect } from "vitest";
import { applyMoveToBoard } from "../game/apply-move.js";
import { setPiece } from "shared";

describe("apply-move", () => {
  it("applyMoveToBoard updates position and flips turn", () => {
    let position = new Map();
    position = setPiece(position, 4, 1, { type: "pawn", color: "white" });
    const state = {
      boardId: "0,0",
      position,
      turn: "white" as const,
      whitePlayerId: null,
      blackPlayerId: null,
      controllerWhite: "human" as const,
      controllerBlack: "human" as const,
    };
    const next = applyMoveToBoard(state, {
      from: { file: 4, rank: 1 },
      to: { file: 4, rank: 3 },
    });
    expect(next.position.has("4,1")).toBe(false);
    expect(next.position.get("4,3")).toEqual({ type: "pawn", color: "white" });
    expect(next.turn).toBe("black");
  });
});
