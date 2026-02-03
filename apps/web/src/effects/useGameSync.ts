import { useEffect } from "react";
import { useWsStore } from "../stores/ws-store.js";
import {
  dispatchGameState,
  dispatchJoined,
  dispatchMoveApplied,
  dispatchBoardTransition,
} from "../stores/actions.js";

/**
 * Subscribe to lastMessage and dispatch to stores by type.
 * Typically used once at app/game level; WebSocketProvider already does this.
 * This hook is for components that need to react to messages or for alternative wiring.
 */
export function useGameSync() {
  const lastMessage = useWsStore((s) => s.lastMessage);

  useEffect(() => {
    if (!lastMessage) return;
    switch (lastMessage.type) {
      case "joined":
        dispatchJoined(lastMessage.playerId, lastMessage.boardId, lastMessage.color);
        break;
      case "game_state":
        dispatchGameState(
          lastMessage.boardId,
          lastMessage.position,
          lastMessage.turn,
          lastMessage.status
        );
        break;
      case "move_applied":
        dispatchMoveApplied(lastMessage.boardId, lastMessage.move, lastMessage.status);
        break;
      case "board_transition":
        dispatchBoardTransition(lastMessage.fromBoardId, lastMessage.toBoardId);
        break;
      default:
        break;
    }
  }, [lastMessage]);
}
