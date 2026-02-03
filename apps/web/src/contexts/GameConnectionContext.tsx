import { createContext, useContext, type ReactNode } from "react";

export type GameMode = "whole_board" | "by_piece";

interface GameConnectionValue {
  wsUrl: string;
  connected: boolean;
  sendJoin: (playerId: string, mode?: GameMode) => void;
  sendMove: (
    boardId: string,
    move: {
      from: { file: number; rank: number };
      to: { file: number; rank: number };
      promotion?: "queen" | "rook" | "bishop" | "knight";
    }
  ) => void;
}

const GameConnectionContext = createContext<GameConnectionValue | null>(null);

export function GameConnectionProvider({
  children,
  value,
}: {
  children: ReactNode;
  value: GameConnectionValue;
}) {
  return (
    <GameConnectionContext.Provider value={value}>
      {children}
    </GameConnectionContext.Provider>
  );
}

export function useGameConnection(): GameConnectionValue | null {
  return useContext(GameConnectionContext);
}
