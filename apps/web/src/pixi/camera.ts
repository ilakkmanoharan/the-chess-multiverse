import type { Container } from "pixi.js";

export interface CameraState {
  x: number;
  y: number;
  scale: number;
}

export function setView(container: Container, x: number, y: number, scale: number): void {
  container.position.set(x, y);
  container.scale.set(scale);
}

export function createCameraState(x = 0, y = 0, scale = 1): CameraState {
  return { x, y, scale };
}
