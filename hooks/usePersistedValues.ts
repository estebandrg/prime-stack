"use client"

import { useState, useEffect } from "react"

export function usePersistedValues(
  slug: string,
  initialValues: Record<string, string | number>,
): [Record<string, string | number>, React.Dispatch<React.SetStateAction<Record<string, string | number>>>] {
  const key = `pstack-calc-${slug}`

  const [values, setValues] = useState<Record<string, string | number>>(() => {
    if (typeof window === "undefined") return initialValues
    try {
      const raw = localStorage.getItem(key)
      if (raw) return { ...initialValues, ...JSON.parse(raw) }
    } catch {}
    return initialValues
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(values))
    } catch {}
  }, [key, values])

  return [values, setValues]
}
