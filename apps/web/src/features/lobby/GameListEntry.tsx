import type { LobbyBoard } from "../../types/lobby.js";

interface GameListEntryProps {
  board: LobbyBoard;
  onJoin: (boardId: string) => void;
}

export function GameListEntry({ board, onJoin }: GameListEntryProps) {
  return (
    <div className="flex items-center justify-between py-2 px-3 border-b hover:bg-gray-50">
      <span className="text-sm font-mono">{board.boardId}</span>
      <span className="text-xs text-gray-500">
        {board.playerCount}/2 · {board.status}
      </span>
      <button
        type="button"
        className="px-3 py-1 text-sm border rounded hover:bg-gray-100 disabled:opacity-50"
        onClick={() => onJoin(board.boardId)}
        disabled={board.status === "full"}
      >
        Join
      </button>
    </div>
  );
}
