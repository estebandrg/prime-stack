export type ToolType = "calculator" | "quiz" | "generator" | "timer" | "utility"

export type ToolCategory =
  | "fitness"
  | "looksmaxxing"
  | "nutrition"
  | "self-improvement"
  | "money"
  | "social"
  | "ai"
  | "study"
  | "utilities"
  | "viral"

export interface ToolInput {
  id: string
  label: string
  type: "number" | "select" | "toggle" | "range" | "text"
  unit?: string
  min?: number
  max?: number
  step?: number
  options?: { label: string; value: string | number }[]
  defaultValue?: number | string
  placeholder?: string
}

export interface FormulaResult {
  primary: { value: number | string; label: string; title?: string; subtitle?: string }
  secondary?: { value: number | string; label: string; sublabel?: string }[]
  description?: string
}

export interface Tool {
  slug: string
  title: string
  description: string
  category: ToolCategory
  type: ToolType
  inputs?: ToolInput[]
  formula?: string
  keywords: string[]
  related: string[]
  trending?: boolean
  new?: boolean
}
