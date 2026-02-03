import { createContext, useContext, type ReactNode } from "react";
import type { Application } from "pixi.js";

const PixiAppContext = createContext<Application | null>(null);

export function PixiAppProvider({
  app,
  children,
}: {
  app: Application | null;
  children: ReactNode;
}) {
  return (
    <PixiAppContext.Provider value={app}>
      {children}
    </PixiAppContext.Provider>
  );
}

export function usePixi(): Application | null {
  return useContext(PixiAppContext);
}
