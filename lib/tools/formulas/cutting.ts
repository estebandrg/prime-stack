import type { FormulaResult } from "../types"

type V = Record<string, number>

export function compute(v: V): FormulaResult {
  const daily = Math.round(v.tdee - v.deficit)
  const weeklyLoss = Math.round((v.deficit * 7 / 7700) * 10) / 10
  const minProtein = Math.round(v.weight * 2.0)
  return {
    primary: { value: daily, label: "KCAL / DAY", title: "Cut Target", subtitle: `${v.deficit} kcal daily deficit` },
    secondary: [
      { value: weeklyLoss, label: "Weekly Loss", sublabel: "kg of fat per week" },
      { value: `${minProtein}g`, label: "Min Protein", sublabel: "2g/kg to preserve muscle" },
    ],
    description: "Maintain a high protein intake and continue resistance training to preserve muscle during a cut.",
  }
}
