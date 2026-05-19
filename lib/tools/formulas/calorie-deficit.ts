import type { FormulaResult } from "../types"

type V = Record<string, number>

export function compute(v: V): FormulaResult {
  const daily = Math.round(v.tdee - v.deficit)
  const weeklyLoss = Math.round((v.deficit * 7 / 7700) * 10) / 10
  const monthlyLoss = Math.round(weeklyLoss * 4.3 * 10) / 10
  return {
    primary: { value: daily, label: "KCAL / DAY", title: "Daily Calories", subtitle: `${v.deficit} kcal below your TDEE` },
    secondary: [
      { value: weeklyLoss, label: "Weekly Loss", sublabel: "kg of fat per week" },
      { value: monthlyLoss, label: "Monthly Loss", sublabel: "kg of fat per month" },
    ],
    description: "A 500 kcal daily deficit equals ~0.5kg of fat loss per week. Do not go below 1,200 kcal/day.",
  }
}
