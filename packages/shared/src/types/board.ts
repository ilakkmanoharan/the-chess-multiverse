/**
 * Board and world coordinate types for the chess multiverse.
 */

/** Unique identifier for a board in the world (e.g. "0,0", "1,-1"). */
export type BoardId = string;

/** 0-based file (column) and rank (row) on a single 8×8 board. */
export interface BoardCoord {
  file: number; // 0..7
  rank: number; // 0..7
}

/** World position: which board (wx, wy) and tile on that board (file, rank). */
export interface WorldCoord {
  wx: number;
  wy: number;
  file: number;
  rank: number;
}

/** Direction from one board to a neighbor. */
export type BoardDirection = "north" | "south" | "east" | "west";
