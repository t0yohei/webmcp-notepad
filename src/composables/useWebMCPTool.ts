import { onMounted, onUnmounted } from 'vue'
import '@mcp-b/global'

type ToolDefinition = Parameters<typeof navigator.modelContext.registerTool>[0]

export function useWebMCPTool(tool: ToolDefinition) {
  let registration: { unregister: () => void } | null = null

  onMounted(() => {
    registration = navigator.modelContext.registerTool(tool)
  })

  onUnmounted(() => {
    registration?.unregister()
  })
}
