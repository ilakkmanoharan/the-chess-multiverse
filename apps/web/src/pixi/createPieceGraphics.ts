import { Graphics, Container, Text } from "pixi.js";
import type { Piece } from "shared";

const WHITE = 0xffffff;
const BLACK = 0x222222;

/** Letter labels so pieces are visible in all fonts (K Q R B N P). */
const PIECE_LETTERS: Record<string, string> = {
  king: "K",
  queen: "Q",
  rook: "R",
  bishop: "B",
  knight: "N",
  pawn: "P",
};

function getPieceLetter(type: string, color: "white" | "black"): string {
  const letter = PIECE_LETTERS[type] ?? "?";
  return color === "white" ? letter : letter.toLowerCase();
}

export function createPieceGraphics(piece: Piece, tileSize: number): Container {
  const container = new Container();
  const color = piece.color === "white" ? WHITE : BLACK;
  const radius = tileSize * 0.38;
  const cx = tileSize / 2;
  const cy = tileSize / 2;

  const circle = new Graphics();
  circle.beginFill(color, 1);
  circle.drawCircle(cx, cy, radius);
  circle.endFill();
  circle.lineStyle(2, color === WHITE ? 0x666666 : 0x111111);
  circle.drawCircle(cx, cy, radius - 1);
  container.addChild(circle);

  const letter = getPieceLetter(piece.type, piece.color);
  const fontSize = Math.round(tileSize * 0.5);
  const textFill = piece.color === "white" ? "#1a1a1a" : "#f0f0f0";
  const text = new Text(letter, {
    fontFamily: "system-ui, Arial, sans-serif",
    fontSize,
    fill: textFill,
    align: "center",
    fontWeight: "bold",
  });
  text.anchor.set(0.5, 0.5);
  text.x = cx;
  text.y = cy;
  text.alpha = 1;
  container.addChild(text);

  (container as Container & { label?: string }).label = `${piece.color}-${piece.type}`;
  return container;
}
