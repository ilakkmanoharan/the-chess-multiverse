/**
 * Firestore document types (serializable; no Map).
 */

export type PieceType = "king" | "queen" | "rook" | "bishop" | "knight" | "pawn";
export type Color = "white" | "black";
export type BoardController = "human" | "ai";

export interface PieceDoc {
  type: PieceType;
  color: Color;
}

/** Position stored in Firestore: key = "file,rank", value = PieceDoc */
export type PositionDoc = Record<string, PieceDoc>;

export interface ProfileDoc {
  displayName: string;
  photoURL?: string;
  createdAt: string;
  updatedAt: string;
}

export interface BoardDoc {
  boardId: string;
  position: PositionDoc;
  turn: Color;
  whitePlayerId: string | null;
  blackPlayerId: string | null;
  controllerWhite: BoardController;
  controllerBlack: BoardController;
  themeId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface SessionDoc {
  playerId: string;
  boardId: string;
  color: Color;
  joinedAt: string;
  updatedAt: string;
}
