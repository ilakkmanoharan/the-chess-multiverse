import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { EmptyState } from "../components/EmptyState.js";

describe("EmptyState", () => {
  it("renders message", () => {
    render(<EmptyState message="No items" />);
    expect(screen.getByText("No items")).toBeTruthy();
  });
});
