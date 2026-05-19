import type { FormulaResult } from "../types"

type V = Record<string, number>

export function compute(v: V): FormulaResult {
  const lbm = v.gender === 1
    ? 0.407 * v.weight + 0.267 * v.height - 19.2
    : 0.252 * v.weight + 0.473 * v.height - 48.3
  const lbmRounded = Math.round(lbm * 10) / 10
  const fatMass = Math.round((v.weight - lbmRounded) * 10) / 10
  const bfPct = Math.round((fatMass / v.weight) * 1000) / 10
  return {
    primary: { value: lbmRounded, label: "KG LEAN MASS", title: "Lean Body Mass", subtitle: "Muscle, bone, organs and water" },
    secondary: [
      { value: fatMass, label: "Fat Mass", sublabel: "kg of body fat" },
      { value: bfPct, label: "Body Fat %", sublabel: "estimated percentage" },
    ],
    description: "Uses the Boer formula. Lean body mass includes all non-fat tissue: muscle, bone, organs and water.",
  }
}
