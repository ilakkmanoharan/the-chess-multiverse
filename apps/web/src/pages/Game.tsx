import { WebSocketProvider } from "../providers/WebSocketProvider.js";
import { useJoinOnMount } from "../effects/useJoinOnMount.js";
import { GameView } from "../components/GameView.js";
import { ErrorBoundary } from "../components/ErrorBoundary.js";

function GamePageContent() {
  useJoinOnMount();
  return (
    <div className="flex flex-col h-screen">
      <header className="p-2 border-b">Chess Multiverse — Game</header>
      <main className="flex-1 min-h-0">
        <ErrorBoundary>
          <GameView />
        </ErrorBoundary>
      </main>
    </div>
  );
}

export function Game() {
  return (
    <WebSocketProvider>
      <GamePageContent />
    </WebSocketProvider>
  );
}
