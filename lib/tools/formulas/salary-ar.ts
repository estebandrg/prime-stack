import type { FormulaResult } from "../types"

type V = Record<string, number>

export function compute(v: V): FormulaResult {
  const jubilacion = v.bruto * 0.11
  const obraSocial = v.bruto * 0.03
  const anssal = v.bruto * 0.003
  const ley19032 = v.bruto * 0.03
  const total = jubilacion + obraSocial + anssal + ley19032
  const neto = v.bruto - total
  return {
    primary: { value: Math.round(neto), label: "Sueldo neto (ARS)" },
    secondary: [
      { value: Math.round(total), label: "Descuentos totales" },
      { value: Math.round(jubilacion), label: "Jubilación (11%)" },
    ],
    description: "Descuentos relación de dependencia",
  }
}
