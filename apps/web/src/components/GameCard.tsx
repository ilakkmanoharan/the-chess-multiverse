import { Card } from "./Card.js";
import type { LobbyBoard } from "../types/lobby.js";

interface GameCardProps {
  board: LobbyBoard;
  onJoin: (boardId: string) => void;
}

export function GameCard({ board, onJoin }: GameCardProps) {
  return (
    <Card title={`Board ${board.boardId}`}>
      <div className="flex justify-between items-center">
        <span className="text-sm text-gray-600">
          {board.playerCount}/2 players · {board.status}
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
    </Card>
  );
}
