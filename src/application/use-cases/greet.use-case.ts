
import { Greeting } from "../../domain/entities/greeting.js";

export class GreetUseCase {
  execute(name: string): Greeting {
    const normalizedName = name.trim();

    if (!normalizedName) {
      throw new Error("O nome é obrigatório.");
    }

    const message = `Olá, ${normalizedName}! Seja bem-vindo ao MCP Server.`;

    return new Greeting(normalizedName, message);
  }
}
