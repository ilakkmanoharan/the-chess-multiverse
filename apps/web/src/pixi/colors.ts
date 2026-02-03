/**
 * Board theme colors (light/dark tile, border).
 */

export const LIGHT_TILE = 0xf0d9b5;
export const DARK_TILE = 0xb58863;
export const BORDER_COLOR = 0x2d2d2d;
export const CURRENT_BOARD_BORDER = 0x4ade80;
export const NEIGHBOR_BOARD_ALPHA = 0.6;

export const THEME_COLORS: Record<string, { light: number; dark: number }> = {
  default: { light: LIGHT_TILE, dark: DARK_TILE },
  ocean: { light: 0x9dd4e0, dark: 0x5b9aa0 },
  forest: { light: 0xb5d99a, dark: 0x6b8e23 },
  lava: { light: 0xffb347, dark: 0xcc5500 },
  void: { light: 0x2d1b4e, dark: 0x1a0a2e },
};
