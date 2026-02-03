import { useEffect, useRef, useState, useCallback, type ReactNode } from "react";
import { connectGameWs } from "../lib/ws-game.js";
import { useWsStore } from "../stores/ws-store.js";
import {
  dispatchGameState,
  dispatchJoined,
  dispatchMoveApplied,
  dispatchBoardTransition,
} from "../stores/actions.js";
import { WS_URL } from "../constants/ws.js";
import { GameConnectionProvider } from "../contexts/GameConnectionContext.js";

interface WebSocketProviderProps {
  children: ReactNode;
  wsUrl?: string;
}

export function WebSocketProvider({ children, wsUrl = WS_URL }: WebSocketProviderProps) {
  const [connected, setConnected] = useState(false);
  const wsRef = useRef<ReturnType<typeof connectGameWs> | null>(null);

  useEffect(() => {
    const url = wsUrl;
    const ws = connectGameWs(url, (msg) => {
      useWsStore.getState().setLastMessage(msg);
      switch (msg.type) {
        case "joined":
          dispatchJoined(msg.playerId, msg.boardId, msg.color);
          break;
        case "game_state":
          dispatchGameState(msg.boardId, msg.position, msg.turn, msg.status);
          break;
        case "move_applied": {
          const MOVE_ANIMATION_MS = 280;
          const payload = { boardId: msg.boardId, move: msg.move, status: msg.status };
          setTimeout(() => {
            dispatchMoveApplied(payload.boardId, payload.move, payload.status);
          }, MOVE_ANIMATION_MS);
          break;
        }
        case "board_transition":
          dispatchBoardTransition(msg.fromBoardId, msg.toBoardId, msg.direction);
          break;
        default:
          break;
      }
    });
    wsRef.current = ws;
    const wsNative = (ws as unknown as { _ws?: WebSocket })._ws;
    const checkConnected = () => setConnected(wsNative?.readyState === WebSocket.OPEN);
    const interval = setInterval(checkConnected, 200);
    return () => {
      clearInterval(interval);
      ws.close();
      wsRef.current = null;
      setConnected(false);
    };
  }, [wsUrl]);

  useEffect(() => {
    useWsStore.getState().setConnected(connected);
  }, [connected]);

  const sendJoin = useCallback((playerId: string, mode?: "whole_board" | "by_piece") => {
    wsRef.current?.sendJoin(playerId, mode);
  }, []);

  const sendMove = useCallback(
    (
      boardId: string,
      move: {
        from: { file: number; rank: number };
        to: { file: number; rank: number };
        promotion?: "queen" | "rook" | "bishop" | "knight";
      }
    ) => {
      wsRef.current?.sendMove(boardId, move);
    },
    []
  );

  return (
    <GameConnectionProvider
      value={{ wsUrl, connected, sendJoin, sendMove }}
    >
      {children}
    </GameConnectionProvider>
  );
}
