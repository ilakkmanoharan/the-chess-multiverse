/**
 * Per-connection WebSocket handler.
 */

import type { WebSocket } from "ws";
import { parseClientMessage } from "./messages.js";
import { send } from "./send.js";
import { handleJoin, handleMove } from "./handlers/index.js";
import { removeSession } from "../game/player-session.js";
import { generatePlayerId } from "../game/join-logic.js";
import { logger } from "../logger.js";

export function handleConnection(ws: WebSocket): void {
  logger.info("WebSocket client connected");

  ws.on("message", (raw: Buffer) => {
    try {
      const data = JSON.parse(raw.toString()) as unknown;
      const msg = parseClientMessage(data);
      if (!msg) {
        send(ws, { type: "error", code: "INVALID_MESSAGE", message: "Invalid message" });
        return;
      }
      if (msg.type === "ping") {
        send(ws, { type: "pong" });
        return;
      }
      if (msg.type === "join") {
        const playerId = msg.playerId || generatePlayerId();
        handleJoin(ws, playerId, msg.mode);
        return;
      }
      if (msg.type === "move") {
        handleMove(ws, msg.boardId, msg.move);
        return;
      }
    } catch {
      send(ws, { type: "error", code: "PARSE_ERROR", message: "Invalid JSON" });
    }
  });

  ws.on("close", () => {
    removeSession(ws);
    logger.debug("WebSocket client disconnected");
  });

  ws.on("error", (err) => {
    logger.error("WebSocket error", err);
  });
}
