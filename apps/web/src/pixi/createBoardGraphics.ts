import { Graphics } from "pixi.js";
import { TILE_SIZE } from "./constants.js";
import { LIGHT_TILE, DARK_TILE, BORDER_COLOR, CURRENT_BOARD_BORDER } from "./colors.js";

type ThemeColors = { light: number; dark: number };

export function createBoardGraphics(theme?: ThemeColors, highlightCurrent = false): Graphics {
  const light = theme?.light ?? LIGHT_TILE;
  const dark = theme?.dark ?? DARK_TILE;
  const g = new Graphics();
  const size = TILE_SIZE * 8;
  g.beginFill(BORDER_COLOR);
  g.drawRect(0, 0, size, size);
  g.endFill();
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const x = col * TILE_SIZE;
      const y = row * TILE_SIZE;
      const color = (row + col) % 2 === 0 ? light : dark;
      g.beginFill(color);
      g.drawRect(x, y, TILE_SIZE, TILE_SIZE);
      g.endFill();
    }
  }
  if (highlightCurrent) {
    g.lineStyle(4, CURRENT_BOARD_BORDER);
    g.drawRect(2, 2, size - 4, size - 4);
  }
  return g;
}
