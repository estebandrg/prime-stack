import type { FormulaResult } from "../types"

type V = Record<string, number>

export function compute(v: V): FormulaResult {
  const r = v.rate / 100 / v.compoundsPerYear
  const n = v.compoundsPerYear * v.years
  const total = v.principal * Math.pow(1 + r, n)
  const interest = total - v.principal
  return {
    primary: { value: Math.round(total), label: "Total ($)" },
    secondary: [
      { value: Math.round(interest), label: "Interest earned ($)" },
      { value: v.principal, label: "Principal ($)" },
    ],
    description: `After ${v.years} years at ${v.rate}% annual interest`,
  }
}
