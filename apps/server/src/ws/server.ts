/**
 * WebSocket server attach to HTTP server.
 */

import type { Server as HttpServer } from "http";
import { WebSocketServer } from "ws";
import { handleConnection } from "./connection.js";

export function attachWsServer(httpServer: HttpServer): WebSocketServer {
  const wss = new WebSocketServer({ server: httpServer, path: "/ws" });
  wss.on("connection", handleConnection);
  return wss;
}
