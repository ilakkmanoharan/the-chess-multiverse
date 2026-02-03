import { EmptyState } from "../../components/EmptyState.js";
import { EMPTY_LOBBY_MESSAGE } from "../../constants/lobby.js";

interface EmptyLobbyProps {
  onCreateClick?: () => void;
}

export function EmptyLobby({ onCreateClick }: EmptyLobbyProps) {
  return (
    <EmptyState
      message={EMPTY_LOBBY_MESSAGE}
      action={
        onCreateClick && (
          <button
            type="button"
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            onClick={onCreateClick}
          >
            Create game
          </button>
        )
      }
    />
  );
}
