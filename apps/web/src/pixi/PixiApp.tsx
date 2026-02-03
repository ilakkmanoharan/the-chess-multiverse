import { useRef, useEffect } from "react";
import { Application } from "pixi.js";

export function PixiApp() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const app = new Application({
      resizeTo: container,
      background: 0x1a1a2e,
    });
    container.appendChild(app.view as HTMLCanvasElement);
    return () => {
      app.destroy(true, { children: true });
    };
  }, []);

  return (
    <div ref={containerRef} className="w-full h-full min-h-[400px] relative" />
  );
}
