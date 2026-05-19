import type { FormulaResult } from "../types"

type V = Record<string, number>

export function compute(v: V): FormulaResult {
  const bmi = v.weight / (v.height / 100) ** 2
  const val = Math.round(bmi * 10) / 10
  let description = ""
  if (val < 18.5) description = "Underweight"
  else if (val < 25) description = "Normal weight"
  else if (val < 30) description = "Overweight"
  else description = "Obese"
  return { primary: { value: val, label: "BMI" }, description }
}
