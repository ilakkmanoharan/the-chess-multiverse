import { Graphics } from "pixi.js";
import { TILE_SIZE } from "./constants.js";
import { CURRENT_BOARD_BORDER } from "./colors.js";

const BOARD_PIXELS = TILE_SIZE * 8;

/**
 * Create a highlight graphics (border) for the current board.
 * Add this as a child of the board container.
 */
export function createCurrentBoardHighlight(): Graphics {
  const g = new Graphics();
  g.lineStyle(4, CURRENT_BOARD_BORDER);
  g.drawRect(0, 0, BOARD_PIXELS, BOARD_PIXELS);
  return g;
}
