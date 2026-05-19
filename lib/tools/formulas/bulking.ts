import type { FormulaResult } from "../types"

type V = Record<string, number>

export function compute(v: V): FormulaResult {
  const daily = Math.round(v.tdee + v.surplus)
  const weeklyGain = Math.round((v.surplus * 7 / 7700) * 100) / 100
  const monthlyGain = Math.round(weeklyGain * 4.3 * 10) / 10
  return {
    primary: { value: daily, label: "KCAL / DAY", title: "Bulk Target", subtitle: `${v.surplus} kcal above maintenance` },
    secondary: [
      { value: weeklyGain, label: "Weekly Gain", sublabel: "kg per week (max potential)" },
      { value: monthlyGain, label: "Monthly Gain", sublabel: "kg per month" },
    ],
    description: "A 200–300 kcal surplus minimizes fat gain while supporting muscle growth. Bigger surpluses gain more fat.",
  }
}
