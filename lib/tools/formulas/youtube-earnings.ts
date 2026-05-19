import type { FormulaResult } from "../types"

type V = Record<string, number>

export function compute(v: V): FormulaResult {
  const monetized = v.monthlyViews * 0.45
  const monthly = (monetized / 1000) * v.cpm
  return {
    primary: { value: Math.round(monthly), label: "$/month (est.)" },
    secondary: [
      { value: Math.round(monthly * 12), label: "$/year (est.)" },
      { value: Math.round(monetized), label: "Monetizable views" },
    ],
    description: `Based on $${v.cpm} CPM`,
  }
}
