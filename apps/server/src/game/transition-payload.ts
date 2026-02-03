/**
 * Build payload for board_transition broadcast.
 */

export interface TransitionPayload {
  fromBoardId: string;
  toBoardId: string;
  direction: string;
}

export function buildTransitionPayload(
  fromBoardId: string,
  toBoardId: string,
  direction: string
): TransitionPayload {
  return { fromBoardId, toBoardId, direction };
}
