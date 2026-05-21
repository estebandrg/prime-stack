import type { Tool } from "./types"

type ToolMessages = Record<string, { title?: string; description?: string }>

export function getToolTitle(tool: Tool, toolMessages: ToolMessages): string {
  return toolMessages[tool.slug]?.title ?? tool.title
}

export function getToolDescription(tool: Tool, toolMessages: ToolMessages): string {
  return toolMessages[tool.slug]?.description ?? tool.description
}

export function extractToolMessages(messages: Record<string, unknown>): ToolMessages {
  return (messages.toolData as ToolMessages) ?? {}
}
