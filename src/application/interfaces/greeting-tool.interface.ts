export interface ToolContent {
  type: "text";
  text: string;
}

export interface GreetingToolInterface {
  execute(input: { name: string }): Promise<{
    content: ToolContent[];
  }>;
}