/**
 * AI types.
 */

import type { Move } from "shared";

export interface AIConfig {
  delayMs?: number;
}

export interface AIMoveResult {
  move: Move;
}
