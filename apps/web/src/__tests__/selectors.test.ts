import { describe, it, expect, beforeEach } from "vitest";
import {
  selectPosition,
  selectTurn,
  selectCurrentBoardId,
  selectSession,
} from "../stores/selectors.js";
import { useGameStore } from "../stores/game-store.js";
import { useSessionStore } from "../stores/session-store.js";

describe("selectors", () => {
  beforeEach(() => {
    useGameStore.setState({
      currentBoardId: "0,0",
      position: new Map([["0,0", { type: "king", color: "white" }]]),
      turn: "white",
    });
    useSessionStore.setState({
      playerId: "p1",
      boardId: "0,0",
      color: "white",
    });
  });

  it("selectPosition returns current position", () => {
    const pos = selectPosition();
    expect(pos.get("0,0")).toEqual({ type: "king", color: "white" });
  });

  it("selectTurn returns turn", () => {
    expect(selectTurn()).toBe("white");
  });

  it("selectCurrentBoardId returns board id", () => {
    expect(selectCurrentBoardId()).toBe("0,0");
  });

  it("selectSession returns session", () => {
    const session = selectSession();
    expect(session.playerId).toBe("p1");
    expect(session.boardId).toBe("0,0");
    expect(session.color).toBe("white");
  });
});
