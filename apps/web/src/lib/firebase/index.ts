/**
 * Firebase app initialization (Auth, Firestore, Storage).
 */

import { initializeApp } from "firebase/app";
import { getAuth, connectAuthEmulator } from "firebase/auth";
import { getFirestore, connectFirestoreEmulator } from "firebase/firestore";
import { getStorage, connectStorageEmulator } from "firebase/storage";
import { getAnalytics, isSupported } from "firebase/analytics";
import { firebaseConfig, isFirebaseConfigured } from "./config.js";

export { isFirebaseConfigured } from "./config.js";

let app: ReturnType<typeof initializeApp> | null = null;

export function getFirebaseApp() {
  if (!app) {
    if (!isFirebaseConfigured()) {
      throw new Error("Firebase is not configured. Set VITE_FIREBASE_* env vars.");
    }
    app = initializeApp(firebaseConfig);
  }
  return app;
}

export function getFirebaseAuth() {
  return getAuth(getFirebaseApp());
}

export function getFirebaseFirestore() {
  return getFirestore(getFirebaseApp());
}

export function getFirebaseStorage() {
  return getStorage(getFirebaseApp());
}

/** Call after getFirebaseApp() to enable analytics (only in browser). */
export async function initAnalytics() {
  const supported = await isSupported();
  if (supported) {
    return getAnalytics(getFirebaseApp());
  }
  return null;
}

/** Connect to emulators (call in dev when using emulators). */
export function connectToEmulators(options: {
  auth?: { url: string };
  firestore?: { host: string; port: number };
  storage?: { host: string; port: number };
}) {
  const a = getFirebaseAuth();
  const fs = getFirebaseFirestore();
  const st = getFirebaseStorage();
  if (options.auth?.url) connectAuthEmulator(a, options.auth.url);
  if (options.firestore) connectFirestoreEmulator(fs, options.firestore.host, options.firestore.port);
  if (options.storage) connectStorageEmulator(st, options.storage.host, options.storage.port);
}
