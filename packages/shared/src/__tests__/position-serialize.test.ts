import { describe, it, expect } from "vitest";
import { positionToObject, objectToPosition } from "../board/position-serialize.js";
import type { Piece } from "../types/piece.js";

describe("position-serialize", () => {
  it("positionToObject and objectToPosition round-trip", () => {
    const position = new Map<string, Piece>([
      ["0,0", { type: "rook", color: "white" }],
      ["4,4", { type: "king", color: "black" }],
    ]);
    const obj = positionToObject(position);
    expect(obj["0,0"]).toEqual({ type: "rook", color: "white" });
    expect(obj["4,4"]).toEqual({ type: "king", color: "black" });
    const back = objectToPosition(obj);
    expect(back.get("0,0")).toEqual({ type: "rook", color: "white" });
    expect(back.get("4,4")).toEqual({ type: "king", color: "black" });
  });
});
