import { describe, it, expect } from "vitest";
import { processMove } from "../game/queen-transition.js";
import { setPiece } from "shared";

describe("queen-transition", () => {
  it("processMove returns no transition for normal move", () => {
    const position = setPiece(
      new Map(),
      4,
      7,
      { type: "queen", color: "white" }
    );
    const state = {
      boardId: "0,0",
      position,
      turn: "white" as const,
      whitePlayerId: null,
      blackPlayerId: null,
      controllerWhite: "human" as const,
      controllerBlack: "human" as const,
    };
    const move = { from: { file: 4, rank: 7 }, to: { file: 4, rank: 5 } };
    const result = processMove(state, move);
    expect(result.transition).toBeUndefined();
  });
});
