import type { Application } from "pixi.js";

export function handleResize(app: Application, container: HTMLElement): void {
  const width = container.clientWidth;
  const height = container.clientHeight;
  app.renderer.resize(width, height);
}
