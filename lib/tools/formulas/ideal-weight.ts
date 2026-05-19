import type { FormulaResult } from "../types"

type V = Record<string, number>

export function compute(v: V): FormulaResult {
  const base = v.gender === 1 ? 50 : 45.5
  const extra = ((v.height - 152.4) / 2.54) * 2.3
  const ideal = Math.round(base + extra)
  return {
    primary: { value: ideal, label: "kg" },
    secondary: [
      { value: Math.round(ideal * 0.9), label: "Lower range" },
      { value: Math.round(ideal * 1.1), label: "Upper range" },
    ],
    description: "Devine formula",
  }
}
