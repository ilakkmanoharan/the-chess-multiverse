import { describe, it, expect, beforeEach } from "vitest";
import { useTransitionStore } from "../stores/transition-store.js";

describe("transition-store", () => {
  beforeEach(() => {
    useTransitionStore.setState({ isTransitioning: false, direction: null });
  });

  it("setTransitioning sets isTransitioning and direction", () => {
    expect(useTransitionStore.getState().isTransitioning).toBe(false);
    useTransitionStore.getState().setTransitioning(true, "north");
    expect(useTransitionStore.getState().isTransitioning).toBe(true);
    expect(useTransitionStore.getState().direction).toBe("north");
  });

  it("setTransitioning(false) clears direction", () => {
    useTransitionStore.getState().setTransitioning(true, "south");
    useTransitionStore.getState().setTransitioning(false);
    expect(useTransitionStore.getState().isTransitioning).toBe(false);
    expect(useTransitionStore.getState().direction).toBeNull();
  });
});
