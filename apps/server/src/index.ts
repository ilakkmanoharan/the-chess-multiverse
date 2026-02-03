/**
 * Chess Multiverse server entry: HTTP + WebSocket.
 */

import { createServer } from "http";
import { config } from "./config.js";
import { logger } from "./logger.js";
import { app } from "./http.js";
import { attachWsServer } from "./ws/server.js";

const httpServer = createServer(app);
attachWsServer(httpServer);

httpServer.listen(config.port, () => {
  logger.info(`Server listening on port ${config.port}`);
});
