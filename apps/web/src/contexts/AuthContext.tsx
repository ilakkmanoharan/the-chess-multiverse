import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import type { User } from "firebase/auth";
import { onAuthStateChanged, signOut as firebaseSignOut } from "firebase/auth";
import { getFirebaseAuth, isFirebaseConfigured } from "../lib/firebase/index.js";
import { getFirebaseFirestore } from "../lib/firebase/index.js";
import { getOrCreateProfile } from "../lib/firestore/profiles.js";
import type { ProfileDoc } from "../lib/firestore/types.js";

interface AuthState {
  user: User | null;
  profile: ProfileDoc | null;
  loading: boolean;
  error: Error | null;
  firebaseReady: boolean;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<ProfileDoc | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const [firebaseReady] = useState(isFirebaseConfigured);

  useEffect(() => {
    if (!firebaseReady) {
      setLoading(false);
      return;
    }
    const auth = getFirebaseAuth();
    const unsubscribe = onAuthStateChanged(auth, async (u) => {
      setUser(u);
      setError(null);
      if (!u) {
        setProfile(null);
        setLoading(false);
        return;
      }
      try {
        const db = getFirebaseFirestore();
        const p = await getOrCreateProfile(db, u.uid, {
          displayName: u.displayName ?? u.email ?? "Player",
          photoURL: u.photoURL ?? undefined,
        });
        setProfile(p);
      } catch (e) {
        setError(e instanceof Error ? e : new Error(String(e)));
        setProfile(null);
      } finally {
        setLoading(false);
      }
    });
    return () => unsubscribe();
  }, [firebaseReady]);

  const signOut = useCallback(async () => {
    if (firebaseReady) {
      const auth = getFirebaseAuth();
      await firebaseSignOut(auth);
    }
  }, [firebaseReady]);

  return (
    <AuthContext.Provider value={{ user, profile, loading, error, firebaseReady, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthState {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
