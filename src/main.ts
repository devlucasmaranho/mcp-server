
import { StdioServerTransport } from "@modelcontextprotocol/server/stdio";

import { createServer } from "./main/server.js";

async function bootstrap() {
  const server = createServer();
  const transport = new StdioServerTransport();

  await server.connect(transport);
}

bootstrap().catch((error: unknown) => {
  console.error("Erro ao iniciar MCP Server:", error);
  process.exit(1);
});
