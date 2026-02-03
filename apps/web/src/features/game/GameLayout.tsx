import type { ReactNode } from "react";

interface GameLayoutProps {
  children: ReactNode;
  sidebar?: ReactNode;
}

export function GameLayout({ children, sidebar }: GameLayoutProps) {
  return (
    <div className="flex h-full w-full">
      <div className="flex-1 min-w-0">{children}</div>
      {sidebar && (
        <aside className="w-64 shrink-0 border-l bg-gray-50 overflow-auto">
          {sidebar}
        </aside>
      )}
    </div>
  );
}
