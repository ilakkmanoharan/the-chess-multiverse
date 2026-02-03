/**
 * Firestore collection names and paths.
 */

export const COLLECTION_PROFILES = "profiles";
export const COLLECTION_BOARDS = "boards";
export const COLLECTION_SESSIONS = "sessions";

export function profilePath(uid: string): string {
  return `${COLLECTION_PROFILES}/${uid}`;
}

export function boardPath(boardId: string): string {
  return `${COLLECTION_BOARDS}/${boardId}`;
}

export function sessionPath(playerId: string): string {
  return `${COLLECTION_SESSIONS}/${playerId}`;
}
