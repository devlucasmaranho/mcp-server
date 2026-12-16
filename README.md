# MCP Server

Servidor desenvolvido em TypeScript que permite conectar assistentes de inteligência artificial a ferramentas, APIs e bancos de dados utilizando o Model Context Protocol (MCP).

## Sobre o projeto

O objetivo deste projeto é permitir que uma IA utilize ferramentas externas de maneira organizada e segura.

Por exemplo, podemos permitir que um assistente consulte informações de uma API, pesquise registros em um banco de dados ou execute operações específicas.

## Tecnologias

- Node.js
- TypeScript
- Model Context Protocol (MCP)
- Zod
- PostgreSQL
- Docker

## Funcionalidades

- [x] Criar servidor MCP.
- [x] Disponibilizar ferramentas para assistentes de IA.
- [ ] Validar parâmetros com Zod.
- [ ] Integrar com APIs externas.
- [ ] Conectar ao PostgreSQL.
- [ ] Consultar e manipular dados.
- [ ] Implementar controle de acesso.
- [ ] Registrar logs das operações.
- [ ] Criar testes automatizados.

## Estrutura do projeto

```text
mcp-server/
├── src/
│   ├── application/
│   │   └── use-cases/
│   ├── domain/
│   ├── infrastructure/
│   │   ├── config/
│   │   ├── database/
│   │   ├── external-apis/
│   │   ├── logger/
│   │   └── mcp/
│   │       ├── tools/
│   │       │   └── greet.tool.ts
│   │       └── transports/
│   ├── main/
│   │   └── server.ts
│   ├── shared/
│   └── main.ts
├── tests/
├── .env
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

## Arquitetura

O projeto utiliza **Clean Architecture**, combinada com princípios da **Arquitetura Hexagonal (Ports & Adapters)** e dos princípios **SOLID**.

O objetivo é manter o código organizado, desacoplado e fácil de evoluir, separando as regras de negócio dos detalhes técnicos, como banco de dados, APIs externas e protocolo MCP.

### Organização das camadas

**Domain (Domínio)**

Responsável pelas regras centrais do negócio. Contém entidades, objetos de valor, contratos e exceções. Não possui dependências de frameworks ou tecnologias externas.

**Application (Aplicação)**

Contém os casos de uso da aplicação (Use Cases), responsáveis por executar as operações do sistema. Coordena as regras de negócio e depende de abstrações, não de implementações específicas.

**Infrastructure (Infraestrutura)**

Responsável pelas integrações técnicas, como servidor MCP, banco de dados, APIs externas, logs e configurações. Implementa os contratos definidos pelas camadas internas.

**Main (Inicialização)**

Responsável por configurar as dependências, realizar a injeção de dependências e inicializar a aplicação.

### Princípios e boas práticas

- **SOLID:** aplicação dos cinco princípios para melhorar a organização, manutenção e extensibilidade do código.
- **Dependency Inversion:** as regras de negócio dependem de abstrações, não de implementações concretas.
- **Separation of Concerns:** cada camada possui responsabilidades bem definidas.
- **Ports & Adapters:** integrações externas são isoladas do núcleo da aplicação.
- **Testabilidade:** os casos de uso podem ser testados independentemente de infraestrutura.

### Fluxo de execução

Uma solicitação recebida pelo servidor MCP passa pelo adapter de entrada, que aciona o caso de uso correspondente. A aplicação executa as regras de negócio e utiliza os adapters de saída quando precisa acessar recursos externos.

O resultado retorna ao cliente MCP pelo mesmo fluxo.

### Benefícios da arquitetura

- Baixo acoplamento entre componentes.
- Facilidade para substituir tecnologias e integrações.
- Melhor organização e manutenção do código.
- Testes independentes das implementações externas.
- Facilidade para adicionar novas ferramentas e funcionalidades.

## Referências e Documentação

Documentações oficiais e materiais utilizados como referência durante o desenvolvimento do projeto.

### Model Context Protocol (MCP)

- [MCP Official Documentation](https://modelcontextprotocol.io/docs/getting-started/intro) — Documentação oficial do protocolo.
- [MCP TypeScript SDK](https://ts.sdk.modelcontextprotocol.io/v2/) — Documentação do SDK oficial para TypeScript.
- [MCP TypeScript SDK - GitHub](https://github.com/modelcontextprotocol/typescript-sdk) — Código-fonte e exemplos oficiais.
- [MCP Server Concepts](https://modelcontextprotocol.io/docs/learn/server-concepts) — Conceitos sobre servidores MCP.

### Arquitetura de Software

- [Clean Architecture](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html) — Conceitos da Clean Architecture.
- [SOLID Principles](https://en.wikipedia.org/wiki/SOLID) — Princípios de design orientado a objetos.
- [Hexagonal Architecture](https://alistair.cockburn.us/hexagonal-architecture/) — Arquitetura Hexagonal (Ports & Adapters).

### Tecnologias

- [Node.js](https://nodejs.org/docs/latest/api/) — Documentação do Node.js.
- [TypeScript](https://www.typescriptlang.org/docs/) — Documentação oficial do TypeScript.
- [Zod](https://zod.dev/) — Validação e definição de schemas.
- [Docker](https://docs.docker.com/) — Documentação do Docker.
- [PostgreSQL](https://www.postgresql.org/docs/) — Documentação do PostgreSQL.

## Instalação

Clone o repositório:

```bash
git clone URL_DO_REPOSITORIO
cd mcp-server
```

Instale as dependências:

```bash
npm install
```

Execute em desenvolvimento:

```bash
npm run dev
```

## Testando com o MCP Inspector

Para testar o servidor localmente via STDIO, execute o MCP Inspector na raiz do projeto (não é necessário rodar `npm run dev` em paralelo em outro terminal):

```bash
npx @modelcontextprotocol/inspector
```

Na interface que abrir no navegador, clique em **Add Servers** e preencha:

* **Server ID:** `mcp-server`
* **Transport:** `stdio (local process)`
* **Command:** `npm`
* **Arguments:** (um por linha)

  ```text
  run
  dev
  ```
* **Working directory:** caminho completo da pasta `mcp-server` (ou deixe `(inherit)` se abriu o Inspector na raiz do projeto)

Após adicionar e conectar o servidor:

1. Vá até a seção **Tools** e clique em **List Tools**.
2. Selecione a ferramenta `greet`.
3. Execute com o argumento:

```json
{
  "name": "Lucas"
}
```

Resultado esperado:

```text
Olá, Lucas! Seja bem-vindo ao MCP Server.
```

## Objetivo

Construir um servidor MCP funcional, organizado e escalável, demonstrando na prática a integração entre TypeScript, inteligência artificial, APIs e bancos de dados.

## Status

Em desenvolvimento.