/**
 * Firestore profile read/write helpers.
 */

import { doc, getDoc, setDoc, updateDoc, type Firestore } from "firebase/firestore";
import type { ProfileDoc } from "./types.js";
import { COLLECTION_PROFILES } from "./collections.js";

const now = () => new Date().toISOString();

export async function getProfile(db: Firestore, uid: string): Promise<ProfileDoc | null> {
  const ref = doc(db, COLLECTION_PROFILES, uid);
  const snap = await getDoc(ref);
  return snap.exists() ? (snap.data() as ProfileDoc) : null;
}

export async function setProfile(
  db: Firestore,
  uid: string,
  data: Pick<ProfileDoc, "displayName"> & Partial<Pick<ProfileDoc, "photoURL">>
): Promise<void> {
  const ref = doc(db, COLLECTION_PROFILES, uid);
  const docData: ProfileDoc = {
    displayName: data.displayName,
    photoURL: data.photoURL,
    createdAt: now(),
    updatedAt: now(),
  };
  await setDoc(ref, docData);
}

export async function updateProfile(
  db: Firestore,
  uid: string,
  updates: Partial<Pick<ProfileDoc, "displayName" | "photoURL">>
): Promise<void> {
  const ref = doc(db, COLLECTION_PROFILES, uid);
  await updateDoc(ref, { ...updates, updatedAt: now() } as Record<string, unknown>);
}

export async function getOrCreateProfile(
  db: Firestore,
  uid: string,
  defaults: { displayName: string; photoURL?: string }
): Promise<ProfileDoc> {
  const existing = await getProfile(db, uid);
  if (existing) return existing;
  await setProfile(db, uid, defaults);
  return getProfile(db, uid) as Promise<ProfileDoc>;
}
