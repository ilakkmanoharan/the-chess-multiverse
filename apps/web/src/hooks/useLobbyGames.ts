import { useState, useEffect } from "react";
import { fetchBoards } from "../api/lobby.js";
import type { LobbyBoard } from "../types/lobby.js";

export function useLobbyGames(): {
  games: LobbyBoard[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
} {
  const [games, setGames] = useState<LobbyBoard[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refetch = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchBoards();
      setGames(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load games");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refetch();
  }, []);

  return { games, loading, error, refetch };
}
