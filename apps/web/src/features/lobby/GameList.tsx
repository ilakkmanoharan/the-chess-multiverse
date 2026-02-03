import { GameListEntry } from "./GameListEntry.js";
import type { LobbyBoard } from "../../types/lobby.js";

interface GameListProps {
  games: LobbyBoard[];
  onJoin: (boardId: string) => void;
}

export function GameList({ games, onJoin }: GameListProps) {
  return (
    <ul className="list-none divide-y border rounded overflow-hidden">
      {games.map((board) => (
        <li key={board.boardId}>
          <GameListEntry board={board} onJoin={onJoin} />
        </li>
      ))}
    </ul>
  );
}
