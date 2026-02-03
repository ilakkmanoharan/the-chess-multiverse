import { describe, it, expect } from "vitest";
import { formatBoardId, formatTurn } from "../format.js";

describe("format", () => {
  it("formatBoardId returns id or dash", () => {
    expect(formatBoardId("0,0")).toBe("0,0");
    expect(formatBoardId(null)).toBe("—");
  });

  it("formatTurn returns White or Black", () => {
    expect(formatTurn("white")).toBe("White");
    expect(formatTurn("black")).toBe("Black");
  });
});
