import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext.js";
import { ROUTES } from "../router/routes.js";

export function Home() {
  const { user, profile } = useAuth();
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">The Chess Multiverse</h1>
      {user ? (
        <p className="mt-2">Signed in as {profile?.displayName ?? user.email ?? user.uid}</p>
      ) : (
        <p className="mt-2">Not signed in.</p>
      )}
      <div className="mt-4 flex gap-4">
        {user ? (
          <Link to={ROUTES.GAME} className="text-blue-600 underline">Play</Link>
        ) : (
          <>
            <Link to={ROUTES.LOGIN} className="text-blue-600 underline">Log in</Link>
            <Link to={ROUTES.SIGNUP} className="text-blue-600 underline">Sign up</Link>
          </>
        )}
      </div>
    </div>
  );
}
