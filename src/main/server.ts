
import { McpServer } from "@modelcontextprotocol/server";

import { GreetUseCase } from "../application/use-cases/greet.use-case.js";
import { GreetTool } from "../infrastructure/mcp/tools/greet.tool.js";

export function createServer() {
  const server = new McpServer({
    name: "mcp-server",
    version: "1.0.0",
  });

  // Dependency Injection
  const greetUseCase = new GreetUseCase();
  const greetTool = new GreetTool(greetUseCase);

  // Register MCP tools
  greetTool.register(server);

  return server;
}
