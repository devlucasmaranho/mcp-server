
export interface GreetingToolInterface {
  execute(input: { name: string }): Promise<{
    content: Array<{
      type: "text";
      text: string;
    }>;
  }>;
}


