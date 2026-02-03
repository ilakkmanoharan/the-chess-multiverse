import { useRef, useEffect, useState } from "react";
import { Application } from "pixi.js";

export function usePixiApp(containerRef: React.RefObject<HTMLDivElement | null>) {
  const appRef = useRef<Application | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const app = new Application({ resizeTo: container });
    appRef.current = app;
    container.appendChild(app.view as HTMLCanvasElement);
    setReady(true);
    return () => {
      app.destroy(true, { children: true });
      appRef.current = null;
      setReady(false);
    };
  }, [containerRef]);

  return { app: appRef.current, ready };
}
