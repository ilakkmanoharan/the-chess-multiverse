import { useRef } from "react";

interface CanvasProps {
  width?: number;
  height?: number;
  className?: string;
}

export function Canvas({ width = 800, height = 600, className }: CanvasProps) {
  const ref = useRef<HTMLCanvasElement>(null);
  return <canvas ref={ref} width={width} height={height} className={className} />;
}
