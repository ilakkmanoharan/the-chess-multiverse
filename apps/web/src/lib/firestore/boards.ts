/**
 * Firestore board read/write helpers.
 */

import { doc, getDoc, setDoc, updateDoc, type Firestore } from "firebase/firestore";
import type { BoardDoc, PositionDoc } from "./types.js";
import { COLLECTION_BOARDS } from "./collections.js";

const now = () => new Date().toISOString();

export async function getBoard(db: Firestore, boardId: string): Promise<BoardDoc | null> {
  const ref = doc(db, COLLECTION_BOARDS, boardId);
  const snap = await getDoc(ref);
  return snap.exists() ? (snap.data() as BoardDoc) : null;
}

export async function setBoard(db: Firestore, data: BoardDoc): Promise<void> {
  const ref = doc(db, COLLECTION_BOARDS, data.boardId);
  await setDoc(ref, { ...data, updatedAt: now() });
}

export async function updateBoard(
  db: Firestore,
  boardId: string,
  updates: Partial<Omit<BoardDoc, "boardId" | "createdAt">>
): Promise<void> {
  const ref = doc(db, COLLECTION_BOARDS, boardId);
  await updateDoc(ref, { ...updates, updatedAt: now() } as Record<string, unknown>);
}

export async function getBoardsByIds(db: Firestore, boardIds: string[]): Promise<Map<string, BoardDoc>> {
  const result = new Map<string, BoardDoc>();
  await Promise.all(
    boardIds.map(async (id) => {
      const b = await getBoard(db, id);
      if (b) result.set(id, b);
    })
  );
  return result;
}

/** Create a BoardDoc with standard starting position. */
export function createInitialBoardDoc(
  boardId: string,
  options: Partial<Pick<BoardDoc, "themeId" | "controllerWhite" | "controllerBlack">> = {}
): BoardDoc {
  const position = standardStartingPosition();
  return {
    boardId,
    position,
    turn: "white",
    whitePlayerId: null,
    blackPlayerId: null,
    controllerWhite: options.controllerWhite ?? "ai",
    controllerBlack: options.controllerBlack ?? "ai",
    themeId: options.themeId,
    createdAt: now(),
    updatedAt: now(),
  };
}

/** Standard chess starting position as PositionDoc. */
export function standardStartingPosition(): PositionDoc {
  const pos: PositionDoc = {};
  const pawnRank = (color: "white" | "black") => (color === "white" ? 1 : 6);
  const pieces: Array<{ type: BoardDoc["position"][string]["type"]; file: number; rank: number; color: "white" | "black" }> = [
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
    pos[`${file},${pawnRank("white")}`] = { type: "pawn", color: "white" };
    pos[`${file},${pawnRank("black")}`] = { type: "pawn", color: "black" };
  }
  return pos;
}
