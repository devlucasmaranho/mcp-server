import type { McpServer } from "@modelcontextprotocol/server";
import * as z from "zod/v4";
import { GreetUseCase } from "../../../application/use-cases/greet.use-case.js";

export class GreetTool {
  constructor(private readonly greetUseCase: GreetUseCase) {}

  register(server: McpServer) {
    server.registerTool(
      "greet",
      {
        description: "Cumprimenta uma pessoa pelo nome.",
        inputSchema: z.object({
          name: z.string().min(1).describe("Nome da pessoa"),
        }),
      },
      async ({ name }) => {
        try {
          const greeting = this.greetUseCase.execute(name);

          return {
            content: [
              {
                type: "text",
                text: greeting.message,
              },
            ],
          };
        } catch (error) {
          return {
            content: [
              {
                type: "text",
                text:
                  error instanceof Error
                    ? error.message
                    : "Erro ao gerar saudação.",
              },
            ],
            isError: true,
          };
        }
      },
    );
  }
}
