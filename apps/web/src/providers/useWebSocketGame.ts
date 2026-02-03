import { useCallback, useRef } from "react";
import { useWsStore } from "../stores/ws-store.js";
import { connectGameWs } from "../lib/ws-game.js";
import { useAuth } from "../contexts/AuthContext.js";
import { WS_URL } from "../constants/ws.js";
import {
  dispatchGameState,
  dispatchJoined,
  dispatchMoveApplied,
  dispatchBoardTransition,
} from "../stores/actions.js";

export function useWebSocketGame(wsUrl = WS_URL) {
  const wsRef = useRef<ReturnType<typeof connectGameWs> | null>(null);
  const setConnected = useWsStore((s) => s.setConnected);
  const setLastMessage = useWsStore((s) => s.setLastMessage);
  const { user } = useAuth();

  const connect = useCallback(() => {
    if (wsRef.current) return;
    const ws = connectGameWs(wsUrl, (msg) => {
      setLastMessage(msg);
      switch (msg.type) {
        case "joined":
          dispatchJoined(msg.playerId, msg.boardId, msg.color);
          break;
        case "game_state":
          dispatchGameState(msg.boardId, msg.position, msg.turn);
          break;
        case "move_applied":
          dispatchMoveApplied(msg.boardId, msg.move);
          break;
        case "board_transition":
          dispatchBoardTransition(msg.fromBoardId, msg.toBoardId);
          break;
        default:
          break;
      }
    });
    wsRef.current = ws;
    const native = (ws as unknown as { _ws?: WebSocket })._ws;
    const check = () => setConnected(native?.readyState === WebSocket.OPEN);
    const interval = setInterval(check, 200);
    return () => {
      clearInterval(interval);
      ws.close();
      wsRef.current = null;
      setConnected(false);
    };
  }, [wsUrl, setConnected, setLastMessage]);

  const sendJoin = useCallback((playerId: string) => {
    wsRef.current?.sendJoin(playerId);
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

  return { connect, sendJoin, sendMove, user };
}
