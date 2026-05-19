import type { FormulaResult } from "../types"

type V = Record<string, number>

export function compute(v: V): FormulaResult {
  const bmr = v.gender === 1
    ? 10 * v.weight + 6.25 * v.height - 5 * v.age + 5
    : 10 * v.weight + 6.25 * v.height - 5 * v.age - 161
  return {
    primary: { value: Math.round(bmr), label: "kcal/day" },
    description: "Basal Metabolic Rate — calories burned at complete rest",
  }
}
