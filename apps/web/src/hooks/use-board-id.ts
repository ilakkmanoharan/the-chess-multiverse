/**
 * useBoardId() from store or session (stub).
 */

import { useState } from "react";

export function useBoardId(): string | null {
  const [boardId] = useState<string | null>(null);
  return boardId;
}
