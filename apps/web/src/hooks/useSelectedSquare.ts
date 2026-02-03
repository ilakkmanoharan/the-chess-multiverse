import { useState } from "react";
import type { SelectedSquare } from "../pixi/input/selection.js";

export function useSelectedSquare(initial: SelectedSquare = null): {
  selected: SelectedSquare;
  setSelected: (sq: SelectedSquare) => void;
} {
  const [selected, setSelected] = useState<SelectedSquare>(initial);
  return { selected, setSelected };
}
