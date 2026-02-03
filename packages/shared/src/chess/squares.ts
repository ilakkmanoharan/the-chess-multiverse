/**
 * Square names and index ↔ (file, rank) for standard chess notation.
 */

import { FILE_LABELS, RANK_LABELS } from "../constants/chess.js";
import type { BoardCoord } from "../types/board.js";

export function squareName(file: number, rank: number): string {
  return FILE_LABELS[file] + RANK_LABELS[rank];
}

export function parseSquareName(square: string): BoardCoord | null {
  if (square.length !== 2) return null;
  const file = FILE_LABELS.indexOf(square[0] as (typeof FILE_LABELS)[number]);
  const rank = RANK_LABELS.indexOf(square[1] as (typeof RANK_LABELS)[number]);
  if (file === -1 || rank === -1) return null;
  return { file, rank };
}

export function squareIndex(file: number, rank: number): number {
  return rank * 8 + file;
}

export function indexToCoord(index: number): BoardCoord {
  const file = index % 8;
  const rank = Math.floor(index / 8);
  return { file, rank };
}
