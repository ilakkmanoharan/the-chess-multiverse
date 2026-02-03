/**
 * Board ↔ world coordinate helpers.
 */

import type { BoardCoord, BoardId, WorldCoord } from "../types/board.js";
import { BOARD_SIZE } from "../constants/chess.js";
import { DIRECTION_DELTA } from "../constants/directions.js";
import type { BoardDirection } from "../types/board.js";

export function boardId(wx: number, wy: number): BoardId {
  return `${wx},${wy}`;
}

export function parseBoardId(id: BoardId): { wx: number; wy: number } {
  const [wx, wy] = id.split(",").map(Number);
  return { wx, wy };
}

export function boardCoordKey(file: number, rank: number): string {
  return `${file},${rank}`;
}

export function parseBoardCoordKey(key: string): BoardCoord {
  const [file, rank] = key.split(",").map(Number);
  return { file, rank };
}

export function boardCoordToWorld(wx: number, wy: number, file: number, rank: number): WorldCoord {
  return { wx, wy, file, rank };
}

export function worldToBoardCoord(w: WorldCoord): BoardCoord {
  return { file: w.file, rank: w.rank };
}

export function neighborBoardId(boardIdStr: BoardId, direction: BoardDirection): BoardId {
  const { wx, wy } = parseBoardId(boardIdStr);
  const [dwx, dwy] = DIRECTION_DELTA[direction];
  return boardId(wx + dwx, wy + dwy);
}

/** Check if (file, rank) is inside a single 8×8 board. */
export function isInBounds(file: number, rank: number): boolean {
  return file >= 0 && file < BOARD_SIZE && rank >= 0 && rank < BOARD_SIZE;
}
