import { createServer } from "http";
import { app } from "./app";
import { createSocketServer } from "./socket";
import { logger } from "./utils/logger";

const httpServer = createServer(app);
const PORT = Number(process.env.PORT) || 3001;

createSocketServer(httpServer);

httpServer.listen(PORT, () => {
  logger.success(`Server running on http://localhost:${PORT}`);
});
