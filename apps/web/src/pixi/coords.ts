import { TILE_SIZE } from "./constants.js";

export function tileToPixels(file: number, rank: number): { x: number; y: number } {
  return {
    x: file * TILE_SIZE,
    y: (7 - rank) * TILE_SIZE,
  };
}

export function pixelsToTile(x: number, y: number): { file: number; rank: number } | null {
  const file = Math.floor(x / TILE_SIZE);
  const rank = 7 - Math.floor(y / TILE_SIZE);
  if (file >= 0 && file < 8 && rank >= 0 && rank < 8) {
    return { file, rank };
  }
  return null;
}
