import { describe, it, expect } from "vitest";
import { getQueenExitDirection, computeTransition } from "../board/transition.js";

describe("board-transition", () => {
  it("getQueenExitDirection returns null when to is on board", () => {
    expect(getQueenExitDirection({ file: 3, rank: 7 }, { file: 3, rank: 6 })).toBe(null);
    expect(getQueenExitDirection({ file: 0, rank: 0 }, { file: 7, rank: 7 })).toBe(null);
  });

  it("getQueenExitDirection returns NORTH when rank >= 8", () => {
    expect(getQueenExitDirection({ file: 3, rank: 7 }, { file: 3, rank: 8 })).toBe("north");
  });

  it("getQueenExitDirection returns SOUTH when rank < 0", () => {
    expect(getQueenExitDirection({ file: 3, rank: 0 }, { file: 3, rank: -1 })).toBe("south");
  });

  it("getQueenExitDirection returns EAST when file >= 8", () => {
    expect(getQueenExitDirection({ file: 7, rank: 3 }, { file: 8, rank: 3 })).toBe("east");
  });

  it("getQueenExitDirection returns WEST when file < 0", () => {
    expect(getQueenExitDirection({ file: 0, rank: 3 }, { file: -1, rank: 3 })).toBe("west");
  });

  it("computeTransition returns toBoardId for direction", () => {
    const r = computeTransition("0,0", "north");
    expect(r.direction).toBe("north");
    expect(r.toBoardId).toBe("0,1");
  });
});
