/**
 * Firebase client config from environment (Vite exposes VITE_*).
 */

export const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN ?? "the-chess-multiverse.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID ?? "the-chess-multiverse",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET ?? "the-chess-multiverse.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID ?? "1091571055393",
  appId: import.meta.env.VITE_FIREBASE_APP_ID ?? "1:1091571055393:web:3d8a1fe0949f332a5adc60",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID ?? "G-S6SWS4YT2S",
} as const;

export function isFirebaseConfigured(): boolean {
  return Boolean(
    firebaseConfig.apiKey &&
      firebaseConfig.projectId &&
      firebaseConfig.appId
  );
}
