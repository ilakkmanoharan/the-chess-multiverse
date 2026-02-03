/**
 * Seed data for Firestore: board positions and optional profiles.
 * Used by seed-firestore script.
 */

export type PieceType = "king" | "queen" | "rook" | "bishop" | "knight" | "pawn";
export type Color = "white" | "black";

export interface PieceDoc {
  type: PieceType;
  color: Color;
}

export type PositionDoc = Record<string, PieceDoc>;

export interface BoardDoc {
  boardId: string;
  position: PositionDoc;
  turn: Color;
  whitePlayerId: string | null;
  blackPlayerId: string | null;
  controllerWhite: "human" | "ai";
  controllerBlack: "human" | "ai";
  themeId?: string;
  createdAt: string;
  updatedAt: string;
}

function now(): string {
  return new Date().toISOString();
}

/** Standard chess starting position. */
export function standardStartingPosition(): PositionDoc {
  const pos: PositionDoc = {};
  const pieces: Array<{ type: PieceType; file: number; rank: number; color: Color }> = [
    { type: "rook", file: 0, rank: 0, color: "white" },
    { type: "knight", file: 1, rank: 0, color: "white" },
    { type: "bishop", file: 2, rank: 0, color: "white" },
    { type: "queen", file: 3, rank: 0, color: "white" },
    { type: "king", file: 4, rank: 0, color: "white" },
    { type: "bishop", file: 5, rank: 0, color: "white" },
    { type: "knight", file: 6, rank: 0, color: "white" },
    { type: "rook", file: 7, rank: 0, color: "white" },
    { type: "rook", file: 0, rank: 7, color: "black" },
    { type: "knight", file: 1, rank: 7, color: "black" },
    { type: "bishop", file: 2, rank: 7, color: "black" },
    { type: "queen", file: 3, rank: 7, color: "black" },
    { type: "king", file: 4, rank: 7, color: "black" },
    { type: "bishop", file: 5, rank: 7, color: "black" },
    { type: "knight", file: 6, rank: 7, color: "black" },
    { type: "rook", file: 7, rank: 7, color: "black" },
  ];
  for (const p of pieces) {
    pos[`${p.file},${p.rank}`] = { type: p.type, color: p.color };
  }
  for (let file = 0; file < 8; file++) {
    pos[`${file},1`] = { type: "pawn", color: "white" };
    pos[`${file},6`] = { type: "pawn", color: "black" };
  }
  return pos;
}

const THEMES = ["ocean", "forest", "lava", "void"] as const;

/** Board IDs for seed: center (0,0) + four neighbors. */
export const SEED_BOARD_IDS = ["0,0", "1,0", "-1,0", "0,1", "0,-1"] as const;

export function getSeedBoards(): BoardDoc[] {
  const position = standardStartingPosition();
  const t = now();
  return SEED_BOARD_IDS.map((boardId, i) => ({
    boardId,
    position: { ...position },
    turn: "white" as Color,
    whitePlayerId: null,
    blackPlayerId: null,
    controllerWhite: "ai" as const,
    controllerBlack: "ai" as const,
    themeId: THEMES[i % THEMES.length],
    createdAt: t,
    updatedAt: t,
  }));
}

export interface ProfileDoc {
  displayName: string;
  photoURL?: string;
  createdAt: string;
  updatedAt: string;
}

/** Optional test profile for manual testing. */
export function getSeedProfile(_uid: string): ProfileDoc {
  const t = now();
  return {
    displayName: "Test Player",
    createdAt: t,
    updatedAt: t,
  };
}
