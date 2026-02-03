/**
 * Random valid position stub. Returns standard starting position for now.
 */

import { standardStartingPosition } from "shared";
import type { Position } from "shared";

export function randomValidPosition(): Position {
  return standardStartingPosition();
}
