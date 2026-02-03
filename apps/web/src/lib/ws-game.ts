/**
 * Game WebSocket: connect, send join/move, onMessage.
 */

import type { ClientMessage, ServerMessage } from "../api/ws-types.js";

export type GameMode = "whole_board" | "by_piece";

export interface GameWs {
  sendJoin: (playerId: string, mode?: GameMode) => void;
  sendMove: (boardId: string, move: { from: { file: number; rank: number }; to: { file: number; rank: number }; promotion?: "queen" | "rook" | "bishop" | "knight" }) => void;
  close: () => void;
}

export function connectGameWs(
  url: string,
  onMessage: (msg: ServerMessage) => void
): GameWs {
  const ws = new WebSocket(url);
  ws.onmessage = (event) => {
    try {
      const msg = JSON.parse(event.data as string) as ServerMessage;
      onMessage(msg);
    } catch {
      // ignore
    }
  };

  return {
    sendJoin(playerId: string, mode?: GameMode) {
      if (ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify({ type: "join", playerId, ...(mode != null && { mode }) } satisfies ClientMessage));
      }
    },
    sendMove(boardId, move) {
      if (ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify({ type: "move", boardId, move } satisfies ClientMessage));
      }
    },
    close() {
      ws.close();
    },
  };
}
