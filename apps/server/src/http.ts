/**
 * HTTP app (Express) and health route.
 */

import express from "express";

const app = express();

app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ ok: true, service: "chess-multiverse-server" });
});

export { app };
