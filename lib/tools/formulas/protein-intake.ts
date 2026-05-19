import type { FormulaResult } from "../types"

type V = Record<string, number>

export function compute(v: V): FormulaResult {
  const opt = Math.round(v.weight * v.multiplier)
  const min = Math.round(v.weight * 1.6)
  const max = Math.round(v.weight * 2.4)
  return {
    primary: { value: opt, label: "G / DAY", title: "Daily Protein", subtitle: `${v.multiplier}g per kg of bodyweight` },
    secondary: [
      { value: min, label: "Minimum", sublabel: "1.6g/kg — general health" },
      { value: max, label: "Maximum", sublabel: "2.4g/kg — bodybuilding" },
    ],
    description: "Higher protein intake supports muscle growth, recovery, and satiety. Distribute evenly across 3–4 meals.",
  }
}
