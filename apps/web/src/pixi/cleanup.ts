import type { Application } from "pixi.js";

export function destroyApp(app: Application): void {
  app.destroy(true, { children: true });
}
