import type { Application } from "pixi.js";

export function getRootContainer(app: Application): ReturnType<Application["stage"]["getChildAt"]> {
  return app.stage;
}
