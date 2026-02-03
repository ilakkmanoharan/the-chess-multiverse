/**
 * Schedule AI turn after delay.
 */

import type { BoardId } from "shared";
import { executeAITurn } from "./ai-turn.js";

const timeouts = new Map<string, ReturnType<typeof setTimeout>>();

export function scheduleAITurn(boardId: BoardId, delayMs: number = 500): void {
  const key = boardId;
  const existing = timeouts.get(key);
  if (existing) clearTimeout(existing);
  timeouts.set(
    key,
    setTimeout(() => {
      timeouts.delete(key);
      executeAITurn(boardId);
    }, delayMs)
  );
}
