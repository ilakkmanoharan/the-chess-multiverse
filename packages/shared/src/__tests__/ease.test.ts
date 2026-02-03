import { describe, it, expect } from "vitest";
import { easeInOutQuad, easeOutCubic } from "../utils/ease.js";

describe("ease", () => {
  it("easeInOutQuad(0) = 0, easeInOutQuad(1) = 1", () => {
    expect(easeInOutQuad(0)).toBe(0);
    expect(easeInOutQuad(1)).toBe(1);
  });

  it("easeOutCubic(0) = 0, easeOutCubic(1) = 1", () => {
    expect(easeOutCubic(0)).toBe(0);
    expect(easeOutCubic(1)).toBe(1);
  });
});
