import { describe, it, expect, beforeEach } from "vitest";
import { dispatchGameState, dispatchJoined, dispatchBoardTransition } from "../stores/actions.js";
import { useGameStore } from "../stores/game-store.js";
import { useSessionStore } from "../stores/session-store.js";

describe("actions", () => {
  beforeEach(() => {
    useGameStore.setState({ currentBoardId: null, position: new Map(), turn: "white" });
    useSessionStore.setState({ playerId: null, boardId: null, color: null });
  });

  it("dispatchGameState updates game store", () => {
    const position = { "0,0": { type: "king", color: "white" } };
    dispatchGameState("0,0", position, "black");
    expect(useGameStore.getState().currentBoardId).toBe("0,0");
    expect(useGameStore.getState().position.get("0,0")).toEqual({ type: "king", color: "white" });
    expect(useGameStore.getState().turn).toBe("black");
  });

  it("dispatchJoined updates session store", () => {
    dispatchJoined("p1", "0,0", "white");
    expect(useSessionStore.getState().playerId).toBe("p1");
    expect(useSessionStore.getState().boardId).toBe("0,0");
    expect(useSessionStore.getState().color).toBe("white");
  });

  it("dispatchBoardTransition updates session and game when board matches", () => {
    useSessionStore.setState({ playerId: "p1", boardId: "0,0", color: "white" });
    dispatchBoardTransition("0,0", "0,1");
    expect(useSessionStore.getState().boardId).toBe("0,1");
    expect(useGameStore.getState().currentBoardId).toBe("0,1");
  });
});
