import { useState, useCallback } from "react";
import { useSendMove } from "./useSendMove.js";

type Status = "idle" | "sending" | "ok" | "error";

export function useMoveSubmission() {
  const sendMove = useSendMove();
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  const submitMove = useCallback(
    (
      from: { file: number; rank: number },
      to: { file: number; rank: number },
      promotion?: "queen" | "rook" | "bishop" | "knight"
    ) => {
      setStatus("sending");
      setError(null);
      try {
        sendMove(from, to, promotion);
        setStatus("ok");
      } catch (e) {
        setError(e instanceof Error ? e.message : "Move failed");
        setStatus("error");
      }
    },
    [sendMove]
  );

  const reset = useCallback(() => {
    setStatus("idle");
    setError(null);
  }, []);

  return { submitMove, status, error, reset };
}
