import Link from "next/link"
import { Zap } from "lucide-react"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import { MobileMenuToggle } from "./MobileMenuToggle"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const navLinks = [
  { href: "/categories/fitness", label: "Fitness" },
  { href: "/categories/nutrition", label: "Nutrition" },
  { href: "/categories/self-improvement", label: "Self Improvement" },
  { href: "/categories/money", label: "Money" },
]

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-4 px-4">
        <Link href="/" className="flex items-center gap-2 font-bold text-foreground">
          <span className="flex size-7 items-center justify-center rounded-lg bg-primary">
            <Zap className="size-4 text-primary-foreground" />
          </span>
          <span className="text-lg">PrimeStack</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                buttonVariants({ variant: "ghost", size: "sm" }),
                "text-muted-foreground hover:text-foreground"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <Link
            href="/about"
            className={cn(
              buttonVariants({ variant: "ghost", size: "sm" }),
              "hidden text-muted-foreground hover:text-foreground md:inline-flex"
            )}
          >
            About
          </Link>
          <ThemeToggle />
          <MobileMenuToggle />
        </div>
      </div>
    </header>
  )
}
