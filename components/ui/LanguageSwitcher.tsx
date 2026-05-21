"use client"

import { useTransition } from "react"
import { useLocale } from "next-intl"
import { useRouter, usePathname } from "@/i18n/navigation"
import type { Locale } from "@/i18n/request"
import { cn } from "@/lib/utils"

const LOCALES: { value: Locale; label: string; flag: string }[] = [
  { value: "en", label: "EN", flag: "🇺🇸" },
  { value: "es", label: "ES", flag: "🇦🇷" },
  { value: "pt", label: "PT", flag: "🇧🇷" },
]

export function LanguageSwitcher() {
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()
  const [isPending, startTransition] = useTransition()

  function handleChange(next: Locale) {
    if (next === locale) return
    startTransition(() => {
      router.replace(pathname, { locale: next })
    })
  }

  return (
    <div className="flex items-center rounded-lg bg-muted p-0.5">
      {LOCALES.map(({ value, label, flag }) => (
        <button
          key={value}
          type="button"
          disabled={isPending}
          onClick={() => handleChange(value)}
          className={cn(
            "rounded-md px-2 py-1 text-xs font-semibold transition-all",
            locale === value
              ? "bg-card text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground",
            isPending && "opacity-50 cursor-not-allowed",
          )}
          aria-label={`Switch to ${label}`}
        >
          <span className="mr-0.5">{flag}</span>
          {label}
        </button>
      ))}
    </div>
  )
}
