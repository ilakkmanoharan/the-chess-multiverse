import type { ServerMessage } from "./ws-types.js";

export function parseGameState(
  msg: unknown
): { boardId: string; position: Record<string, { type: string; color: string }>; turn: string } | null {
  if (msg && typeof msg === "object" && "type" in msg && (msg as ServerMessage).type === "game_state") {
    const m = msg as unknown as { boardId: string; position: Record<string, { type: string; color: string }>; turn: string };
    return { boardId: m.boardId, position: m.position, turn: m.turn };
  }
  return null;
}

export function parseMoveApplied(
  msg: unknown
): { boardId: string; move: { from: { file: number; rank: number }; to: { file: number; rank: number } } } | null {
  if (msg && typeof msg === "object" && "type" in msg && (msg as ServerMessage).type === "move_applied") {
    const m = msg as unknown as { boardId: string; move: { from: { file: number; rank: number }; to: { file: number; rank: number } } };
    return { boardId: m.boardId, move: m.move };
  }
  return null;
}
