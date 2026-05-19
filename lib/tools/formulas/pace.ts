import type { FormulaResult } from "../types"

type V = Record<string, number>

export function compute(v: V): FormulaResult {
  const totalMin = v.hours * 60 + v.minutes + (v.seconds ?? 0) / 60
  if (totalMin === 0 || v.distance === 0) {
    return { primary: { value: "—", label: "MIN / KM", title: "Pace" }, description: "Enter a valid distance and time." }
  }
  const paceDecimal = totalMin / v.distance
  const paceMin = Math.floor(paceDecimal)
  const paceSec = Math.round((paceDecimal - paceMin) * 60)
  const speedKmh = Math.round((v.distance / (totalMin / 60)) * 10) / 10

  const milePace = paceDecimal * 1.60934
  const milePaceMin = Math.floor(milePace)
  const milePaceSec = Math.round((milePace - milePaceMin) * 60)

  return {
    primary: {
      value: `${paceMin}:${String(paceSec).padStart(2, "0")}`,
      label: "MIN / KM",
      title: "Your Pace",
      subtitle: `${speedKmh} km/h average speed`,
    },
    secondary: [
      { value: `${milePaceMin}:${String(milePaceSec).padStart(2, "0")}`, label: "Pace per Mile", sublabel: "min/mile" },
      { value: speedKmh, label: "Speed", sublabel: "km/h" },
    ],
    description: "A 5:00/km pace equals 12 km/h. A sub-4:00/km is competitive amateur level.",
  }
}
