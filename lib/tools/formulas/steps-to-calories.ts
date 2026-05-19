import type { FormulaResult } from "../types"

type V = Record<string, number>

export function compute(v: V): FormulaResult {
  const calories = Math.round(v.steps * 0.04 * (v.weight / 70))
  const distanceKm = Math.round(v.steps * 0.000762 * 10) / 10
  const fatBurned = Math.round((calories / 7700) * 10000) / 10000
  return {
    primary: { value: calories, label: "KCAL BURNED", title: "Calories Burned", subtitle: `From ${Number(v.steps).toLocaleString()} steps` },
    secondary: [
      { value: distanceKm, label: "Distance", sublabel: "approximate km walked" },
      { value: fatBurned, label: "Fat Burned", sublabel: "kg of fat tissue" },
    ],
    description: "Based on an average stride length of 76cm. Actual calories vary with terrain, pace, and fitness level.",
  }
}
