import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext.js";
import { ROUTES } from "../router/routes.js";
import { cn } from "../utils/cn.js";

export function NavBar() {
  const { user, signOut } = useAuth();
  const location = useLocation();

  const linkClass = (path: string) =>
    cn(
      "px-3 py-2 rounded text-sm font-medium",
      location.pathname === path
        ? "bg-gray-200 text-gray-900"
        : "text-gray-600 hover:bg-gray-100"
    );

  return (
    <nav className="flex items-center gap-2 p-2 border-b bg-white" aria-label="Main">
      <Link to={ROUTES.HOME} className={linkClass(ROUTES.HOME)}>
        Home
      </Link>
      <Link to={ROUTES.LOBBY} className={linkClass(ROUTES.LOBBY)}>
        Lobby
      </Link>
      <Link to={ROUTES.GAME} className={linkClass(ROUTES.GAME)}>
        Game
      </Link>
      <div className="flex-1" />
      {user ? (
        <button
          type="button"
          className="px-3 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded"
          onClick={() => signOut()}
        >
          Logout
        </button>
      ) : (
        <Link to={ROUTES.LOGIN} className={linkClass(ROUTES.LOGIN)}>
          Login
        </Link>
      )}
    </nav>
  );
}
