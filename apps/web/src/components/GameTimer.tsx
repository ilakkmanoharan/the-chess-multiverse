import { useGameTimer } from "../hooks/useGameTimer.js";

function formatTime(ms: number): string {
  const m = Math.floor(ms / 60000);
  const s = Math.floor((ms % 60000) / 1000);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function GameTimer() {
  const { whiteTime, blackTime } = useGameTimer();
  return (
    <div className="flex gap-4 text-sm tabular-nums">
      <span title="White time">{formatTime(whiteTime)}</span>
      <span title="Black time">{formatTime(blackTime)}</span>
    </div>
  );
}
