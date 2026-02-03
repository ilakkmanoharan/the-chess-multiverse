/**
 * Send and broadcast helpers.
 */

import type { WebSocket } from "ws";
import type { ServerMessage } from "shared";
import { stringifyServerMessage } from "./messages.js";

export function send(ws: WebSocket, msg: ServerMessage): void {
  ws.send(stringifyServerMessage(msg));
}

export function broadcast(connections: WebSocket[], msg: ServerMessage): void {
  const payload = stringifyServerMessage(msg);
  for (const ws of connections) {
    if (ws.readyState === 1) ws.send(payload);
  }
}
