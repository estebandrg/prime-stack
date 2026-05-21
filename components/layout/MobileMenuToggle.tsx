"use client"

import { useState, useEffect } from "react"
import { Link } from "@/i18n/navigation"
import { Menu, X, Coffee } from "lucide-react"
import { useTranslations } from "next-intl"

const COFFEE_URL = "https://buymeacoffee.com/primestack"

export function MobileMenuToggle() {
  const t = useTranslations("nav")
  const tFooter = useTranslations("footer")
  const navLinks = [
    { href: "/categories/fitness", label: t("fitness") },
    { href: "/categories/nutrition", label: t("nutrition") },
    { href: "/categories/self-improvement", label: t("selfImprovement") },
    { href: "/categories/money", label: t("money") },
    { href: "/about", label: t("about") },
  ]
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex size-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground md:hidden"
        aria-label={open ? t("closeMenu") : t("openMenu")}
        aria-expanded={open}
      >
        {open ? <X className="size-5" /> : <Menu className="size-5" />}
      </button>

      {open && (
        <div
          className="fixed inset-0 top-14 z-40 flex flex-col bg-background md:hidden"
          aria-label="Mobile navigation"
        >
          <nav className="flex flex-col gap-1 p-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex items-center rounded-xl px-4 py-3.5 text-base font-medium text-foreground transition-colors hover:bg-muted hover:text-primary"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="mt-auto border-t border-border p-4">
            <a
              href={COFFEE_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-card px-4 py-3.5 text-sm font-medium text-foreground transition-colors hover:border-primary/40 hover:bg-primary/5 hover:text-primary"
            >
              <Coffee className="size-4" />
              {tFooter("buyMeCoffee")}
            </a>
          </div>
        </div>
      )}
    </>
  )
}
