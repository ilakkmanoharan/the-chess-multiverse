import { Link } from "react-router-dom";
import { ROUTES } from "../router/routes.js";

export function NotFound() {
  return (
    <div className="p-6 text-center">
      <h1 className="text-2xl font-bold">404</h1>
      <p className="mt-2">Page not found.</p>
      <Link to={ROUTES.HOME} className="mt-4 inline-block text-blue-600 underline">
        Go home
      </Link>
    </div>
  );
}
