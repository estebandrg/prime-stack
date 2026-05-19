import type { FormulaResult } from "../types"

type V = Record<string, number>

export function compute(v: V): FormulaResult {
  const orm = v.weight * (1 + v.reps / 30)
  return {
    primary: { value: Math.round(orm), label: "kg (1RM)" },
    secondary: [
      { value: Math.round(orm * 0.9), label: "90% — 3 reps" },
      { value: Math.round(orm * 0.8), label: "80% — 8 reps" },
      { value: Math.round(orm * 0.7), label: "70% — 12 reps" },
    ],
    description: "Epley formula",
  }
}
