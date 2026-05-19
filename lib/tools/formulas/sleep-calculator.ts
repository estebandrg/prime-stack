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
  const asleep = (v.bedtime + 0.25) % 24
  const wake4 = (asleep + 6.0) % 24
  const wake5 = (asleep + 7.5) % 24
  const wake6 = (asleep + 9.0) % 24
  return {
    primary: { value: fmt(wake5), label: "OPTIMAL WAKE", title: "Best Wake Time", subtitle: "7.5h sleep — 5 complete cycles" },
    secondary: [
      { value: fmt(wake4), label: "6h sleep", sublabel: "4 cycles — minimum" },
      { value: fmt(wake6), label: "9h sleep", sublabel: "6 cycles — recovery" },
    ],
    description: "Each sleep cycle is ~90 minutes. Waking between cycles reduces grogginess. Assumes 15 min to fall asleep.",
  }
}
