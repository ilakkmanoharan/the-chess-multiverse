/**
 * Seed Firestore with boards and optional test profile.
 * Run: npm run seed:firestore (from repo root) or from server: npx tsx src/scripts/seed-firestore.ts
 * Requires: GOOGLE_APPLICATION_CREDENTIALS env pointing to service account JSON, or default credentials.
 */

import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { initializeApp, getApps, cert, type ServiceAccount } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import { getSeedBoards, getSeedProfile } from "./seed-data.js";

const COLLECTION_BOARDS = "boards";
const COLLECTION_PROFILES = "profiles";

function findKeyPath(keyPath: string): string | null {
  const cwd = process.cwd();
  const candidates = [
    resolve(cwd, keyPath),
    resolve(cwd, "..", "..", keyPath),
    resolve(keyPath),
  ].filter((p) => existsSync(p));
  return candidates[0] ?? null;
}

function getAdminApp() {
  if (getApps().length > 0) {
    return getApps()[0]!;
  }
  const keyPath = process.env.GOOGLE_APPLICATION_CREDENTIALS;
  if (keyPath) {
    const absolutePath = findKeyPath(keyPath);
    if (!absolutePath) {
      throw new Error(
        `Service account key not found. Tried: ${keyPath} (from cwd ${process.cwd()}). ` +
          "Download from Firebase Console → Project Settings → Service accounts → Generate new private key, then set GOOGLE_APPLICATION_CREDENTIALS=./serviceAccountKey.json (place file in repo root or apps/server)."
      );
    }
    const json = readFileSync(absolutePath, "utf-8");
    const serviceAccount = JSON.parse(json) as ServiceAccount;
    return initializeApp({ credential: cert(serviceAccount) });
  }
  return initializeApp({ projectId: "the-chess-multiverse" });
}

async function main() {
  const app = getAdminApp();
  const db = getFirestore(app);

  console.log("Seeding Firestore: boards and optional test profile…");

  const boards = getSeedBoards();
  const batch = db.batch();

  for (const board of boards) {
    const ref = db.collection(COLLECTION_BOARDS).doc(board.boardId);
    batch.set(ref, board);
  }
  await batch.commit();
  console.log(`Created ${boards.length} boards: ${boards.map((b) => b.boardId).join(", ")}`);

  const testUid = process.env.SEED_TEST_UID;
  if (testUid) {
    const profile = getSeedProfile(testUid);
    await db.collection(COLLECTION_PROFILES).doc(testUid).set(profile);
    console.log(`Created test profile for uid: ${testUid}`);
  } else {
    console.log("Skip profiles (set SEED_TEST_UID to create a test profile).");
  }

  console.log("Seed done.");
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
