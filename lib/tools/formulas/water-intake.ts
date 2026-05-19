import type { FormulaResult } from "../types"

type V = Record<string, number>

export function compute(v: V): FormulaResult {
  const baseMl = v.weight * 35
  const totalMl = baseMl + v.activity * 500
  const liters = Math.round(totalMl / 100) / 10
  const glasses = Math.round(liters / 0.25)
  return {
    primary: { value: liters, label: "LITERS / DAY", title: "Daily Water", subtitle: "Including activity adjustment" },
    secondary: [
      { value: glasses, label: "Glasses", sublabel: "250ml glasses per day" },
      { value: Math.round(baseMl / 100) / 10, label: "Base Intake", sublabel: "Without activity bonus" },
    ],
    description: "Based on 35ml per kg of bodyweight + 500ml per active day. Increase intake in hot climates.",
  }
}
