"use client"

import { useState, useEffect, useRef } from "react"

export function useCountUp(target: number, duration = 650): string {
  const [display, setDisplay] = useState(() => String(Math.round(target)))
  const rafRef = useRef(0)
  const startRef = useRef(0)
  const fromRef = useRef(0)

  useEffect(() => {
    cancelAnimationFrame(rafRef.current)
    const from = fromRef.current
    fromRef.current = target
    startRef.current = 0

    const isDecimal = target % 1 !== 0 || from % 1 !== 0

    function tick(ts: number) {
      if (!startRef.current) startRef.current = ts
      const t = Math.min((ts - startRef.current) / duration, 1)
      const eased = 1 - Math.pow(1 - t, 3)
      const val = from + (target - from) * eased
      setDisplay(
        isDecimal
          ? val.toFixed(1)
          : Math.round(val).toLocaleString(),
      )
      if (t < 1) rafRef.current = requestAnimationFrame(tick)
    }

    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [target, duration])

  return display
}
