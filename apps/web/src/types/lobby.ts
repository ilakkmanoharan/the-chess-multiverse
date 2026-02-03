export interface LobbyGame {
  boardId: string;
  whitePlayerId: string | null;
  blackPlayerId: string | null;
  createdAt?: number;
}

export interface LobbyBoard {
  boardId: string;
  status: "open" | "full";
  playerCount: number;
}
