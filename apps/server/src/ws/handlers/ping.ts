import type { WebSocket } from "ws";
import { send } from "../send.js";

export function handlePing(ws: WebSocket): void {
  send(ws, { type: "pong" });
}
