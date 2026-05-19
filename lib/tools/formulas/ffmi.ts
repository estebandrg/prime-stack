import type { FormulaResult } from "../types"

type V = Record<string, number>

export function compute(v: V): FormulaResult {
  const lbm = v.weight * (1 - v.bodyFat / 100)
  const ffmi = lbm / (v.height / 100) ** 2
  const normalized = ffmi + 6.1 * (1.8 - v.height / 100)
  const val = Math.round(normalized * 10) / 10
  let description = ""
  if (val < 18) description = "Below average"
  else if (val < 20) description = "Average"
  else if (val < 22) description = "Above average"
  else if (val < 23) description = "Excellent"
  else if (val < 26) description = "Superior — approaching natural limits"
  else description = "Likely enhanced"
  return { primary: { value: val, label: "FFMI" }, description }
}
