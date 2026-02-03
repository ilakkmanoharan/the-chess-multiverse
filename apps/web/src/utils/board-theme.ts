import { THEME_COLORS } from "../pixi/colors.js";

export function getThemeForBoard(boardId: string): { light: number; dark: number } {
  const hash = boardId.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0);
  const ids = Object.keys(THEME_COLORS);
  const key = ids[Math.abs(hash) % ids.length] ?? "default";
  return THEME_COLORS[key] ?? THEME_COLORS.default;
}
