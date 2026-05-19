import type { FormulaResult } from "../types"

type V = Record<string, number>

export function compute(v: V): FormulaResult {
  const protein = Math.round(v.weight * v.proteinMultiplier)
  const fat = Math.round((v.calories * 0.25) / 9)
  const carbs = Math.round((v.calories - protein * 4 - fat * 9) / 4)
  return {
    primary: { value: protein, label: "g protein" },
    secondary: [
      { value: carbs, label: "g carbs" },
      { value: fat, label: "g fat" },
    ],
    description: `Based on ${Math.round(v.calories)} kcal/day`,
  }
}
