import { useAuth } from "./contexts/AuthContext.js";

function AppContent() {
  const { user, profile, loading, error, firebaseReady } = useAuth();

  if (loading) return <div>Loading…</div>;
  if (error) return <div>Error: {error.message}</div>;
  if (!firebaseReady) {
    return (
      <div>
        <h1>The Chess Multiverse</h1>
        <p>Firebase is not configured. Set VITE_FIREBASE_* in .env (see .env.example).</p>
      </div>
    );
  }

  return (
    <div>
      <h1>The Chess Multiverse</h1>
      <p>Phase 1 — Firebase connected. UI coming in next phases.</p>
      {user ? (
        <p>
          Signed in as {profile?.displayName ?? user.email ?? user.uid}
        </p>
      ) : (
        <p>Not signed in. Use Firebase Auth (Email/Password or Google) to sign in.</p>
      )}
    </div>
  );
}

export default AppContent;
