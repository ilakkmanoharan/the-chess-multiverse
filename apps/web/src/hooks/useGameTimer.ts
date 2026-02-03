import { useState, useEffect, useRef } from "react";
import { useGameStore } from "../stores/game-store.js";
import { TIMER_DEFAULT_MS } from "../constants/hud.js";

/**
 * Stub game timer: counts down from TIMER_DEFAULT_MS per side.
 * Does not sync with server yet.
 */
export function useGameTimer() {
  const turn = useGameStore((s) => s.turn);
  const [whiteTime, setWhiteTime] = useState(TIMER_DEFAULT_MS);
  const [blackTime, setBlackTime] = useState(TIMER_DEFAULT_MS);
  const lastTick = useRef(Date.now());
  const activeRef = useRef<"white" | "black">(turn);

  useEffect(() => {
    activeRef.current = turn;
  }, [turn]);

  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      const delta = now - lastTick.current;
      lastTick.current = now;
      if (activeRef.current === "white") {
        setWhiteTime((t) => Math.max(0, t - delta));
      } else {
        setBlackTime((t) => Math.max(0, t - delta));
      }
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return { whiteTime, blackTime };
}
