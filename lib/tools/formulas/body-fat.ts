import type { FormulaResult } from "../types"

type V = Record<string, number>

export function compute(v: V): FormulaResult {
  const bmi = v.weight / (v.height / 100) ** 2
  const bf = 1.2 * bmi + 0.23 * v.age - 10.8 * (v.gender ?? 1) - 5.4
  const val = Math.max(3, Math.round(bf * 10) / 10)
  const male = v.gender === 1
  let category = ""
  if (male) {
    if (val < 6) category = "Essential fat"
    else if (val < 14) category = "Athletic"
    else if (val < 18) category = "Fit"
    else if (val < 25) category = "Average"
    else category = "Obese"
  } else {
    if (val < 14) category = "Essential fat"
    else if (val < 21) category = "Athletic"
    else if (val < 25) category = "Fit"
    else if (val < 32) category = "Average"
    else category = "Obese"
  }
  const fatMass = Math.round(v.weight * (val / 100) * 10) / 10
  const leanMass = Math.round((v.weight - fatMass) * 10) / 10
  return {
    primary: { value: val, label: "% BODY FAT", title: "Body Fat", subtitle: category },
    secondary: [
      { value: leanMass, label: "Lean Mass", sublabel: "kg — muscle, bone & organs" },
      { value: fatMass, label: "Fat Mass", sublabel: "kg of body fat" },
    ],
    description: "Uses the Deurenberg BMI-based formula. For precise results use DEXA scan or calipers.",
  }
}
