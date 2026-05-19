import type { Tool, ToolCategory } from "./types"
import { toolRegistry } from "./registry"

export function getToolBySlug(slug: string): Tool | undefined {
  return toolRegistry.find((t) => t.slug === slug)
}

export function getToolsByCategory(category: ToolCategory): Tool[] {
  return toolRegistry.filter((t) => t.category === category)
}

export function getTrendingTools(limit = 6): Tool[] {
  return toolRegistry.filter((t) => t.trending).slice(0, limit)
}

export function getNewTools(limit = 6): Tool[] {
  return toolRegistry.filter((t) => t.new).slice(0, limit)
}

export function getRelatedTools(tool: Tool, limit = 4): Tool[] {
  return tool.related
    .map((slug) => getToolBySlug(slug))
    .filter((t): t is Tool => !!t)
    .slice(0, limit)
}

export function searchTools(query: string): Tool[] {
  const q = query.toLowerCase()
  return toolRegistry.filter(
    (t) =>
      t.title.toLowerCase().includes(q) ||
      t.description.toLowerCase().includes(q) ||
      t.keywords.some((k) => k.includes(q))
  )
}
