import type { FormulaResult } from "../types"

type V = Record<string, number>

function fmt(h: number): string {
  const hour = ((Math.floor(h) % 24) + 24) % 24
  const min = Math.round((h % 1) * 60)
  const p = hour >= 12 ? "PM" : "AM"
  const h12 = hour % 12 || 12
  return `${h12}:${String(min).padStart(2, "0")} ${p}`
}

export function compute(v: V): FormulaResult {
  const bed4 = ((v.wakeTime - 6.25) + 24) % 24
  const bed5 = ((v.wakeTime - 7.75) + 24) % 24
  const bed6 = ((v.wakeTime - 9.25) + 24) % 24
  return {
    primary: { value: fmt(bed5), label: "IDEAL BEDTIME", title: "Go to Bed At", subtitle: "7.5h sleep — 5 complete cycles" },
    secondary: [
      { value: fmt(bed4), label: "6h sleep", sublabel: "4 cycles — minimum" },
      { value: fmt(bed6), label: "9h sleep", sublabel: "6 cycles — recovery" },
    ],
    description: "Each sleep cycle is ~90 minutes. Going to bed at these times helps you wake up naturally between cycles.",
  }
}
