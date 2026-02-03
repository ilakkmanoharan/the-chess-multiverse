/**
 * WebSocket message type guards and parsers.
 */

import type { ClientMessage, ServerMessage } from "shared";

export function parseClientMessage(data: unknown): ClientMessage | null {
  if (data === null || typeof data !== "object" || !("type" in data)) return null;
  const obj = data as Record<string, unknown>;
  switch (obj.type) {
    case "join": {
      if (typeof obj.playerId !== "string") return null;
      const mode = obj.mode === "whole_board" || obj.mode === "by_piece" ? obj.mode : undefined;
      return {
        type: "join",
        playerId: obj.playerId,
        displayName: typeof obj.displayName === "string" ? obj.displayName : undefined,
        mode,
      };
    }
    case "move":
      if (typeof obj.boardId !== "string" || !obj.move || typeof obj.move !== "object") return null;
      const move = obj.move as Record<string, unknown>;
      const from = move.from as { file: number; rank: number } | undefined;
      const to = move.to as { file: number; rank: number } | undefined;
      if (!from || !to || typeof from.file !== "number" || typeof from.rank !== "number" || typeof to.file !== "number" || typeof to.rank !== "number")
        return null;
      return { type: "move", boardId: obj.boardId as string, move: { from, to, promotion: move.promotion as "queen" | "rook" | "bishop" | "knight" | undefined } };
    case "ping":
      return { type: "ping" };
    default:
      return null;
  }
}

export function stringifyServerMessage(msg: ServerMessage): string {
  return JSON.stringify(msg);
}
