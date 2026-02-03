import { describe, it, expect } from "vitest";
import { boardId, parseBoardId, isInBounds } from "../utils/coord.js";

describe("coord", () => {
  it("boardId formats wx,wy", () => {
    expect(boardId(0, 0)).toBe("0,0");
    expect(boardId(1, -1)).toBe("1,-1");
  });

  it("parseBoardId parses id string", () => {
    expect(parseBoardId("0,0")).toEqual({ wx: 0, wy: 0 });
    expect(parseBoardId("1,-1")).toEqual({ wx: 1, wy: -1 });
  });

  it("isInBounds returns true for 0-7", () => {
    expect(isInBounds(0, 0)).toBe(true);
    expect(isInBounds(7, 7)).toBe(true);
    expect(isInBounds(4, 4)).toBe(true);
  });

  it("isInBounds returns false for out of range", () => {
    expect(isInBounds(-1, 0)).toBe(false);
    expect(isInBounds(8, 0)).toBe(false);
    expect(isInBounds(0, -1)).toBe(false);
    expect(isInBounds(0, 8)).toBe(false);
  });
});
