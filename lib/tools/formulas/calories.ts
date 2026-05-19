import type { FormulaResult } from "../types"

type V = Record<string, number>

export function compute(v: V): FormulaResult {
  const bmr = v.gender === 1
    ? 10 * v.weight + 6.25 * v.height - 5 * v.age + 5
    : 10 * v.weight + 6.25 * v.height - 5 * v.age - 161
  const tdee = bmr * v.activity
  const goal = v.goal === 0 ? tdee - 500 : v.goal === 2 ? tdee + 500 : tdee
  return {
    primary: { value: Math.round(goal), label: "kcal/day" },
    secondary: [{ value: Math.round(tdee), label: "Maintenance" }],
  }
}
