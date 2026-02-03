/**
 * Board neighbor directions (N/S/E/W) and deltas.
 */

import type { BoardDirection } from "../types/board.js";

export const NORTH: BoardDirection = "north";
export const SOUTH: BoardDirection = "south";
export const EAST: BoardDirection = "east";
export const WEST: BoardDirection = "west";

export const DIRECTIONS: BoardDirection[] = [NORTH, SOUTH, EAST, WEST];

/** (dwx, dwy) for each direction. North = wy+1, South = wy-1, East = wx+1, West = wx-1. */
export const DIRECTION_DELTA: Record<BoardDirection, [number, number]> = {
  north: [0, 1],
  south: [0, -1],
  east: [1, 0],
  west: [-1, 0],
};
