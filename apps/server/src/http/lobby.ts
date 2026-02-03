/**
 * Optional HTTP lobby endpoint: GET /api/boards → list open boards.
 * Mount in http.ts if needed.
 */

import type { Request, Response } from "express";

export function getLobbyBoards(_req: Request, res: Response): void {
  res.json([]);
}
