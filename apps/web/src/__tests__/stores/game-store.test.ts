import { describe, it, expect, beforeEach } from "vitest";
import { useGameStore } from "../../stores/game-store.js";

describe("game-store", () => {
  beforeEach(() => {
    useGameStore.setState({
      currentBoardId: null,
      position: new Map(),
      turn: "white",
    });
  });

  it("setBoardState updates position and turn", () => {
    const position = new Map([["0,0", { type: "rook", color: "white" }]]);
    useGameStore.getState().setBoardState("0,0", position, "white");
    expect(useGameStore.getState().currentBoardId).toBe("0,0");
    expect(useGameStore.getState().position.get("0,0")).toEqual({ type: "rook", color: "white" });
    expect(useGameStore.getState().turn).toBe("white");
  });

  it("applyMove moves piece and flips turn", () => {
    const position = new Map([
      ["4,1", { type: "pawn", color: "white" }],
    ]);
    useGameStore.setState({ position, turn: "white" });
    useGameStore.getState().applyMove({ file: 4, rank: 1 }, { file: 4, rank: 3 });
    expect(useGameStore.getState().position.has("4,1")).toBe(false);
    expect(useGameStore.getState().position.get("4,3")).toEqual({ type: "pawn", color: "white" });
    expect(useGameStore.getState().turn).toBe("black");
  });
});
