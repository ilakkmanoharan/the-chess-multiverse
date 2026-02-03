import { Container } from "pixi.js";

export const LAYER_NAMES = {
  BACKGROUND: "background",
  BOARDS: "boards",
  PIECES: "pieces",
  HIGHLIGHTS: "highlights",
  UI: "ui",
} as const;

export function getOrCreateLayer(
  stage: Container,
  name: string,
  index?: number
): Container {
  let layer = stage.getChildByName(name) as Container | null;
  if (!layer) {
    layer = new Container();
    layer.name = name;
    if (index !== undefined) {
      stage.addChildAt(layer, index);
    } else {
      stage.addChild(layer);
    }
  }
  return layer;
}
