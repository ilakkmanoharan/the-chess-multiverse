import { LobbyLayout, GameList, CreateGameButton, EmptyLobby } from "../features/lobby/index.js";
import { useLobbyGames } from "../hooks/useLobbyGames.js";
import { LoadingSpinner } from "../components/LoadingSpinner.js";
import { useGameModeStore } from "../stores/game-mode-store.js";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../router/routes.js";

export function Lobby() {
  const { games, loading, error, refetch } = useLobbyGames();
  const navigate = useNavigate();
  const { mode, setMode } = useGameModeStore();

  const handleJoin = (_boardId: string) => {
    navigate(ROUTES.GAME);
  };

  return (
    <LobbyLayout title="Lobby">
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <label htmlFor="game-mode" className="text-sm font-medium text-gray-700">
              Game mode:
            </label>
            <select
              id="game-mode"
              value={mode}
              onChange={(e) => setMode(e.target.value as "whole_board" | "by_piece")}
              className="border rounded px-2 py-1 text-sm"
            >
              <option value="whole_board">By whole board</option>
              <option value="by_piece">By piece</option>
            </select>
          </div>
          <CreateGameButton />
          <button
            type="button"
            className="px-3 py-1 text-sm border rounded hover:bg-gray-100"
            onClick={() => refetch()}
          >
            Refresh
          </button>
        </div>
        {error && <p className="text-sm text-red-600">{error}</p>}
        {loading ? (
          <div className="flex justify-center py-8">
            <LoadingSpinner size="lg" />
          </div>
        ) : games.length === 0 ? (
          <EmptyLobby />
        ) : (
          <GameList games={games} onJoin={handleJoin} />
        )}
      </div>
    </LobbyLayout>
  );
}
