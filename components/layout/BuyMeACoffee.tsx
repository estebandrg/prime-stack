"use client"

import { Coffee } from "lucide-react"

const COFFEE_URL = "https://buymeacoffee.com/primestack"

export function BuyMeACoffee() {
  return (
    <a
      href={COFFEE_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Buy me a coffee"
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground shadow-lg shadow-black/20 transition-all hover:border-primary/50 hover:bg-primary/5 hover:text-primary md:hidden"
    >
      <Coffee className="size-4" />
      <span>Coffee</span>
    </a>
  )
}
