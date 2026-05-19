import type { FormulaResult } from "../types"

type V = Record<string, number>

export function compute(v: V): FormulaResult {
  const base = v.usdValue * v.exchangeRate
  const aduana = base * 0.5
  const iva = (base + aduana) * 0.21
  const iibb = base * 0.03
  const total = base + aduana + iva + iibb
  return {
    primary: { value: Math.round(total), label: "Total a pagar (ARS)" },
    secondary: [
      { value: Math.round(aduana), label: "Impuesto aduanero (50%)" },
      { value: Math.round(iva), label: "IVA (21%)" },
    ],
    description: "Estimación compras personales del exterior",
  }
}
