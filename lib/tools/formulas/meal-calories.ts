import type { FormulaResult } from "../types"

type V = Record<string, number>

export function compute(v: V): FormulaResult {
  const proteinKcal = Math.round(v.protein * 4)
  const carbsKcal = Math.round(v.carbs * 4)
  const fatKcal = Math.round(v.fat * 9)
  const total = proteinKcal + carbsKcal + fatKcal
  return {
    primary: { value: total, label: "TOTAL KCAL", title: "Meal Calories", subtitle: "From protein, carbs and fat" },
    secondary: [
      { value: `${proteinKcal} kcal`, label: "From Protein", sublabel: `${v.protein}g × 4 kcal/g` },
      { value: `${carbsKcal} kcal`, label: "From Carbs", sublabel: `${v.carbs}g × 4 kcal/g` },
    ],
    description: `Breakdown — Protein: ${proteinKcal} kcal | Carbs: ${carbsKcal} kcal | Fat: ${fatKcal} kcal`,
  }
}
