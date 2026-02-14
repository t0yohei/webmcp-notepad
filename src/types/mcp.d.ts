declare global {
  interface Navigator {
    modelContext: {
      registerTool(tool: {
        name: string
        description: string
        inputSchema: {
          type: string
          properties: Record<string, unknown>
          required?: string[]
        }
        execute(args: Record<string, unknown>): Promise<{
          content: Array<{ type: string; text: string }>
        }>
      }): { unregister: () => void }

      provideContext(context: {
        tools: Array<{
          name: string
          description: string
          inputSchema: {
            type: string
            properties: Record<string, unknown>
            required?: string[]
          }
          execute(args: Record<string, unknown>): Promise<{
            content: Array<{ type: string; text: string }>
          }>
        }>
      }): void
    }
  }
}

export {}
