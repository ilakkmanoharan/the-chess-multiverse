/**
 * Firestore session (player location) helpers.
 */

import { doc, getDoc, setDoc, updateDoc, collection, query, where, getDocs, type Firestore } from "firebase/firestore";
import type { SessionDoc } from "./types.js";
import { COLLECTION_SESSIONS } from "./collections.js";

const now = () => new Date().toISOString();

export async function getSession(db: Firestore, playerId: string): Promise<SessionDoc | null> {
  const ref = doc(db, COLLECTION_SESSIONS, playerId);
  const snap = await getDoc(ref);
  return snap.exists() ? (snap.data() as SessionDoc) : null;
}

export async function setSession(
  db: Firestore,
  playerId: string,
  boardId: string,
  color: "white" | "black"
): Promise<SessionDoc> {
  const ref = doc(db, COLLECTION_SESSIONS, playerId);
  const data: SessionDoc = {
    playerId,
    boardId,
    color,
    joinedAt: now(),
    updatedAt: now(),
  };
  await setDoc(ref, data);
  return data;
}

export async function updateSession(
  db: Firestore,
  playerId: string,
  updates: Partial<Pick<SessionDoc, "boardId" | "color">>
): Promise<void> {
  const ref = doc(db, COLLECTION_SESSIONS, playerId);
  await updateDoc(ref, { ...updates, updatedAt: now() } as Record<string, unknown>);
}

export async function getSessionsOnBoard(db: Firestore, boardId: string): Promise<SessionDoc[]> {
  const ref = collection(db, COLLECTION_SESSIONS);
  const q = query(ref, where("boardId", "==", boardId));
  const snap = await getDocs(q);
  return snap.docs.map((d) => d.data() as SessionDoc);
}
