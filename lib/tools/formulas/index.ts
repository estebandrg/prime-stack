import type { FormulaResult } from "../types"
import { compute as bmi } from "./bmi"
import { compute as bmr } from "./bmr"
import { compute as tdee } from "./tdee"
import { compute as calories } from "./calories"
import { compute as macros } from "./macros"
import { compute as ffmi } from "./ffmi"
import { compute as oneRepMax } from "./one-rep-max"
import { compute as idealWeight } from "./ideal-weight"
import { compute as compoundInterest } from "./compound-interest"
import { compute as salaryAr } from "./salary-ar"
import { compute as importTaxAr } from "./import-tax-ar"
import { compute as youtubeEarnings } from "./youtube-earnings"
import { compute as bodyFat } from "./body-fat"
import { compute as proteinIntake } from "./protein-intake"
import { compute as waterIntake } from "./water-intake"
import { compute as calorieDeficit } from "./calorie-deficit"
import { compute as bulking } from "./bulking"
import { compute as cutting } from "./cutting"
import { compute as pace } from "./pace"
import { compute as cyclingCalories } from "./cycling-calories"
import { compute as stepsToCalories } from "./steps-to-calories"
import { compute as leanBodyMass } from "./lean-body-mass"
import { compute as mealCalories } from "./meal-calories"
import { compute as intermittentFasting } from "./intermittent-fasting"
import { compute as sleepCalculator } from "./sleep-calculator"
import { compute as wakeUpCycle } from "./wake-up-cycle"

type Values = Record<string, number>

const formulaMap: Record<string, (v: Values) => FormulaResult> = {
  bmi,
  bmr,
  tdee,
  calories,
  macros,
  ffmi,
  "one-rep-max": oneRepMax,
  "ideal-weight": idealWeight,
  "compound-interest": compoundInterest,
  "salary-ar": salaryAr,
  "import-tax-ar": importTaxAr,
  "youtube-earnings": youtubeEarnings,
  "body-fat": bodyFat,
  "protein-intake": proteinIntake,
  "water-intake": waterIntake,
  "calorie-deficit": calorieDeficit,
  bulking,
  cutting,
  pace,
  "cycling-calories": cyclingCalories,
  "steps-to-calories": stepsToCalories,
  "lean-body-mass": leanBodyMass,
  "meal-calories": mealCalories,
  "intermittent-fasting": intermittentFasting,
  "sleep-calculator": sleepCalculator,
  "wake-up-cycle": wakeUpCycle,
}

export function evaluateFormula(formula: string, values: Values): FormulaResult | null {
  const fn = formulaMap[formula]
  if (!fn) return null
  try {
    return fn(values)
  } catch {
    return null
  }
}
