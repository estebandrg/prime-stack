import Link from "next/link"
import { Zap, Coffee } from "lucide-react"
import { categoryMeta, toolRegistry } from "@/lib/tools/registry"

const COFFEE_URL = "https://buymeacoffee.com/primestack"

export function Footer() {
  const year = new Date().getFullYear()
  const cats = Object.entries(categoryMeta).slice(0, 8)

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2 font-bold text-foreground">
              <span className="flex size-7 items-center justify-center rounded-lg bg-primary">
                <Zap className="size-4 text-primary-foreground" />
              </span>
              PrimeStack
            </Link>
            <p className="max-w-xs text-sm text-muted-foreground">
              {toolRegistry.length}+ free calculators for fitness, looksmaxxing, finance and self-improvement. No signup. No BS.
            </p>
            <a
              href={COFFEE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground transition-all hover:border-primary/40 hover:bg-primary/5 hover:text-primary"
            >
              <Coffee className="size-4" />
              Buy me a coffee
            </a>
          </div>

          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Categories</p>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2">
              {cats.map(([slug, meta]) => (
                <Link
                  key={slug}
                  href={`/categories/${slug}`}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {meta.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Site</p>
            <div className="flex flex-col gap-2">
              <Link href="/" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Home</Link>
              <Link href="/about" className="text-sm text-muted-foreground transition-colors hover:text-foreground">About</Link>
              <span className="text-sm text-muted-foreground">All tools are 100% free</span>
              <span className="text-sm text-muted-foreground">No account needed</span>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-border pt-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-muted-foreground">© {year} PrimeStack. All tools are free, no signup required.</p>
          <p className="text-xs text-muted-foreground">Built for men who want to optimize everything.</p>
        </div>
      </div>
    </footer>
  )
}
