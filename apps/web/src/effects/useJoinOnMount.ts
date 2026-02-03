import { useEffect, useRef } from "react";
import { useAuth } from "../contexts/AuthContext.js";
import { useGameConnection } from "../contexts/useGameConnection.js";
import { useGameModeStore } from "../stores/game-mode-store.js";

/**
 * When user and WS are connected, send join(playerId, mode).
 * Requires GameConnectionProvider (e.g. from WebSocketProvider wrapping game route).
 */
export function useJoinOnMount() {
  const { user } = useAuth();
  const conn = useGameConnection();
  const mode = useGameModeStore((s) => s.mode);
  const sentRef = useRef(false);

  useEffect(() => {
    if (!user?.uid || !conn?.connected) {
      sentRef.current = false;
      return;
    }
    if (sentRef.current) return;
    sentRef.current = true;
    conn.sendJoin(user.uid, mode);
  }, [user?.uid, conn?.connected, conn, mode]);
}
