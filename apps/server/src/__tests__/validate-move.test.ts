import { describe, it, expect } from "vitest";
import { validateMove } from "../game/validate-move.js";
import { standardStartingPosition } from "shared";

describe("validate-move", () => {
  it("validateMove returns true for legal e2-e4", () => {
    const position = standardStartingPosition();
    const state = {
      boardId: "0,0",
      position,
      turn: "white" as const,
      whitePlayerId: null,
      blackPlayerId: null,
      controllerWhite: "human" as const,
      controllerBlack: "human" as const,
    };
    const move = { from: { file: 4, rank: 1 }, to: { file: 4, rank: 3 } };
    expect(validateMove(state, move)).toBe(true);
  });

  it("validateMove returns false for wrong turn", () => {
    const position = standardStartingPosition();
    const state = {
      boardId: "0,0",
      position,
      turn: "black" as const,
      whitePlayerId: null,
      blackPlayerId: null,
      controllerWhite: "human" as const,
      controllerBlack: "human" as const,
    };
    const move = { from: { file: 4, rank: 1 }, to: { file: 4, rank: 3 } };
    expect(validateMove(state, move)).toBe(false);
  });
});
