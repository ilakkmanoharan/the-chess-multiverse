import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getFirebaseAuth, isFirebaseConfigured } from "../lib/firebase/index.js";
import { signInWithEmailAndPassword, signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { ROUTES } from "../router/routes.js";

export function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  if (!isFirebaseConfigured()) {
    return (
      <div className="p-6 max-w-md mx-auto">
        <h1 className="text-2xl font-bold">Log in</h1>
        <div className="mt-4 p-4 bg-amber-50 border border-amber-200 rounded text-sm text-amber-900">
          <p className="font-medium">Firebase is not configured.</p>
          <p className="mt-2">
            Copy <code className="bg-amber-100 px-1 rounded">.env.example</code> to{" "}
            <code className="bg-amber-100 px-1 rounded">.env</code> in the project root and set the{" "}
            <code className="bg-amber-100 px-1 rounded">VITE_FIREBASE_*</code> variables. Then restart the dev server.
          </p>
        </div>
        <p className="mt-4 text-sm">
          No account? <Link to={ROUTES.SIGNUP} className="text-blue-600 underline">Sign up</Link>
        </p>
      </div>
    );
  }

  const auth = getFirebaseAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate(ROUTES.HOME);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    }
  };

  const handleGoogle = async () => {
    setError(null);
    try {
      await signInWithPopup(auth, new GoogleAuthProvider());
      navigate(ROUTES.HOME);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Google sign-in failed");
    }
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <h1 className="text-2xl font-bold">Log in</h1>
      <form onSubmit={handleSubmit} className="mt-4 space-y-4">
        <div>
          <label className="block text-sm font-medium">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1 block w-full border rounded px-3 py-2"
          />
        </div>
        <div>
          <label className="block text-sm font-medium">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1 block w-full border rounded px-3 py-2"
          />
        </div>
        {error && <p className="text-red-600 text-sm">{error}</p>}
        <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded">
          Log in
        </button>
      </form>
      <button
        type="button"
        onClick={handleGoogle}
        className="mt-4 w-full border rounded py-2"
      >
        Sign in with Google
      </button>
      <p className="mt-4 text-sm">
        No account? <Link to={ROUTES.SIGNUP} className="text-blue-600 underline">Sign up</Link>
      </p>
    </div>
  );
}
