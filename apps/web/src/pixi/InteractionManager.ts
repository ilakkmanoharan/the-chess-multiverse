import type { Application } from "pixi.js";

/**
 * Enable pointer events on the stage so that pointerdown/up/move fire.
 * Pixi v8: set eventMode so stage receives events.
 */
export function enableStageInteraction(app: Application): void {
  app.stage.eventMode = "static";
  app.stage.hitArea = app.screen;
}
