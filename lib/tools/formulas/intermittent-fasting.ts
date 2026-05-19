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
  const eatDuration = 24 - v.protocol
  const fastEnd = (v.fastStart + v.protocol) % 24
  const eatEnd = (fastEnd + eatDuration) % 24
  return {
    primary: { value: fmt(fastEnd), label: "FAST ENDS AT", title: "Break Your Fast", subtitle: `${v.protocol}:${eatDuration} Protocol` },
    secondary: [
      { value: fmt(fastEnd), label: "Eating starts", sublabel: `Eat until ${fmt(eatEnd)}` },
      { value: `${eatDuration}h`, label: "Eating window", sublabel: `${fmt(fastEnd)} – ${fmt(eatEnd)}` },
    ],
    description: "During the fasting window only water, black coffee and plain tea are allowed. Break your fast with protein.",
  }
}
