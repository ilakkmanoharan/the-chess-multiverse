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

export interface ConnectGameWsOptions {
  onMessage: (msg: ServerMessage) => void;
  onOpen?: () => void;
  onClose?: () => void;
}

export function connectGameWs(url: string, onMessage: (msg: ServerMessage) => void): GameWs;
export function connectGameWs(url: string, options: ConnectGameWsOptions): GameWs;
export function connectGameWs(
  url: string,
  onMessageOrOptions: ((msg: ServerMessage) => void) | ConnectGameWsOptions
): GameWs {
  const onMessage = typeof onMessageOrOptions === "function" ? onMessageOrOptions : onMessageOrOptions.onMessage;
  const onOpen = typeof onMessageOrOptions === "function" ? undefined : onMessageOrOptions.onOpen;
  const onClose = typeof onMessageOrOptions === "function" ? undefined : onMessageOrOptions.onClose;

  const ws = new WebSocket(url);
  ws.onopen = () => onOpen?.();
  ws.onclose = () => onClose?.();
  ws.onerror = () => onClose?.();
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
