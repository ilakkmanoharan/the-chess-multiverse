import { describe, it, expect, vi, beforeEach } from "vitest";
import { assignBoardForNewPlayer } from "../game/join-logic.js";
import * as playerSession from "../game/player-session.js";
import * as world from "../game/world.js";

vi.mock("../game/player-session.js");
vi.mock("../game/world.js");
vi.mock("../game/board-manager.js");

describe("join-logic", () => {
  const mockWs = {} as import("ws").WebSocket;

  beforeEach(() => {
    vi.mocked(playerSession.getConnectionsByBoard).mockReturnValue([]);
    vi.mocked(world.getOrCreateBoard).mockReturnValue({
      boardId: "0,0",
      position: new Map(),
      turn: "white",
      whitePlayerId: null,
      blackPlayerId: null,
      controllerWhite: "ai",
      controllerBlack: "ai",
    });
  });

  it("assignBoardForNewPlayer assigns center and white for 1st player", () => {
    vi.mocked(playerSession.getConnectionsByBoard).mockReturnValue([]);
    const result = assignBoardForNewPlayer(mockWs, "p1");
    expect(result.boardId).toBe("0,0");
    expect(result.color).toBe("white");
    expect(playerSession.setSession).toHaveBeenCalledWith(mockWs, {
      playerId: "p1",
      boardId: "0,0",
      color: "white",
    });
  });

  it("assignBoardForNewPlayer assigns center and black for 2nd player", () => {
    vi.mocked(playerSession.getConnectionsByBoard).mockReturnValue([{} as import("ws").WebSocket]);
    const result = assignBoardForNewPlayer(mockWs, "p2");
    expect(result.boardId).toBe("0,0");
    expect(result.color).toBe("black");
    expect(playerSession.setSession).toHaveBeenCalledWith(mockWs, {
      playerId: "p2",
      boardId: "0,0",
      color: "black",
    });
  });
});
