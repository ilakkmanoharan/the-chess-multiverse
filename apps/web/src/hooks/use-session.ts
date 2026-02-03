/**
 * useSession() from sessionStore + auth.
 */

import { useSessionStore } from "../stores/session-store.js";
import { useAuth } from "../contexts/AuthContext.js";

export function useSession() {
  const { user } = useAuth();
  const playerId = useSessionStore((s) => s.playerId);
  const boardId = useSessionStore((s) => s.boardId);
  const color = useSessionStore((s) => s.color);
  return { user, playerId, boardId, color };
}
