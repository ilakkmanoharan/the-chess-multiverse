import type { ReactNode } from "react";

interface LobbyLayoutProps {
  children: ReactNode;
  title?: string;
}

export function LobbyLayout({ children, title = "Lobby" }: LobbyLayoutProps) {
  return (
    <div className="flex flex-col h-full">
      <header className="p-4 border-b">
        <h1 className="text-xl font-semibold">{title}</h1>
      </header>
      <main className="flex-1 overflow-auto p-4">{children}</main>
    </div>
  );
}
