import type { FormulaResult } from "../types"

type V = Record<string, number>

export function compute(v: V): FormulaResult {
  const bmr = v.gender === 1
    ? 10 * v.weight + 6.25 * v.height - 5 * v.age + 5
    : 10 * v.weight + 6.25 * v.height - 5 * v.age - 161
  const tdee = bmr * v.activity
  return {
    primary: { value: Math.round(tdee), label: "CALORIES / DAY", title: "Maintenance", subtitle: "To maintain your current weight" },
    secondary: [
      { value: Math.round(tdee - 500), label: "Cutting", sublabel: "Lose 0.5kg per week" },
      { value: Math.round(tdee + 500), label: "Bulking", sublabel: "Gain 0.5kg per week" },
    ],
    description: "These estimates are based on the Mifflin-St Jeor Equation, the most accurate widely accepted formula for calculating BMR.",
  }
}
