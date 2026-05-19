import type { FormulaResult } from "../types"

type V = Record<string, number>

export function compute(v: V): FormulaResult {
  const hours = v.duration / 60
  const calories = Math.round(v.met * v.weight * hours)
  const perHour = Math.round(v.met * v.weight)
  const fatBurned = Math.round((calories / 7700) * 1000) / 1000
  return {
    primary: { value: calories, label: "KCAL BURNED", title: "Calories Burned", subtitle: `In ${v.duration} minutes of cycling` },
    secondary: [
      { value: perHour, label: "Per Hour", sublabel: "kcal/hour at this intensity" },
      { value: fatBurned, label: "Fat Burned", sublabel: "kg of fat tissue" },
    ],
    description: "MET values: Easy leisure = 5, Moderate = 8, High intensity = 12. 1kg of fat ≈ 7,700 kcal.",
  }
}
