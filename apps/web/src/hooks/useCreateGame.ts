import { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { createGame } from "../api/lobby.js";
import { ROUTES } from "../router/routes.js";

export function useCreateGame(): {
  createAndJoin: () => Promise<void>;
  loading: boolean;
  error: string | null;
} {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createAndJoin = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { boardId } = await createGame();
      navigate(`${ROUTES.GAME}?board=${encodeURIComponent(boardId)}`);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to create game");
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  return { createAndJoin, loading, error };
}
