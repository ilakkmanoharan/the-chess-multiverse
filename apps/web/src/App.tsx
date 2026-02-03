import { AuthProvider } from "./contexts/AuthContext.js";
import { AppRouter } from "./router.js";

function App() {
  return (
    <AuthProvider>
      <AppRouter />
    </AuthProvider>
  );
}

export default App;
