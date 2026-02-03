/**
 * WebSocket client: connect, send, onMessage, close.
 */

import type { ClientMessage, ServerMessage } from "shared";

export interface WsClient {
  connect(): void;
  send(msg: ClientMessage): void;
  onMessage(cb: (msg: ServerMessage) => void): void;
  close(): void;
}

export function createWsClient(url: string): WsClient {
  let ws: WebSocket | null = null;
  let onMessageCb: ((msg: ServerMessage) => void) | null = null;

  return {
    connect() {
      ws = new WebSocket(url);
      ws.onmessage = (event) => {
        try {
          const msg = JSON.parse(event.data as string) as ServerMessage;
          onMessageCb?.(msg);
        } catch {
          // ignore parse errors
        }
      };
    },
    send(msg: ClientMessage) {
      if (ws?.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify(msg));
      }
    },
    onMessage(cb: (msg: ServerMessage) => void) {
      onMessageCb = cb;
    },
    close() {
      ws?.close();
      ws = null;
    },
  };
}
