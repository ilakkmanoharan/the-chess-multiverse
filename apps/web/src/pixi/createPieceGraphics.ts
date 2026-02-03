import { Graphics } from "pixi.js";
import type { Piece } from "shared";

const WHITE = 0xffffff;
const BLACK = 0x222222;

export function createPieceGraphics(piece: Piece, tileSize: number): Graphics {
  const g = new Graphics();
  const color = piece.color === "white" ? WHITE : BLACK;
  const radius = tileSize * 0.35;
  const cx = tileSize / 2;
  const cy = tileSize / 2;
  g.beginFill(color);
  g.drawCircle(cx, cy, radius);
  g.endFill();
  g.lineStyle(1, color === WHITE ? 0x888888 : 0x666666);
  g.drawCircle(cx, cy, radius - 2);
  (g as Graphics & { label?: string }).label = `${piece.color}-${piece.type}`;
  return g;
}
