import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Layout } from "./components/Layout.js";
import { ProtectedRoute } from "./components/ProtectedRoute.js";
import { Home } from "./pages/Home.js";
import { Login } from "./pages/Login.js";
import { SignUp } from "./pages/SignUp.js";
import { Game } from "./pages/Game.js";
import { Lobby } from "./pages/Lobby.js";
import { NotFound } from "./pages/NotFound.js";
import { ROUTES } from "./router/routes.js";

const router = createBrowserRouter([
  {
    path: ROUTES.HOME,
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: ROUTES.LOGIN, element: <Login /> },
      { path: ROUTES.SIGNUP, element: <SignUp /> },
      {
        path: ROUTES.LOBBY,
        element: (
          <ProtectedRoute>
            <Lobby />
          </ProtectedRoute>
        ),
      },
      {
        path: ROUTES.GAME,
        element: (
          <ProtectedRoute>
            <Game />
          </ProtectedRoute>
        ),
      },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
