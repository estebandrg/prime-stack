import type { Metadata } from "next"
import Link from "next/link"
import { Zap, Target, Shield, Gauge, Coffee, ArrowRight } from "lucide-react"
import { Navbar } from "@/components/layout/Navbar"
import { toolRegistry, categoryMeta } from "@/lib/tools/registry"

export const metadata: Metadata = {
  title: "About",
  description: "PrimeStack is a free library of 100+ calculators and tools for fitness, looksmaxxing, finance and self-improvement. No signup, no BS.",
}

const values = [
  {
    icon: Target,
    title: "Built for optimization",
    desc: "Every tool answers a real question. No bloat, no filler.",
  },
  {
    icon: Shield,
    title: "100% free, forever",
    desc: "No paywalls, no premium tier, no data collection.",
  },
  {
    icon: Gauge,
    title: "Instant results",
    desc: "Every calculation is real-time. No loading spinners.",
  },
]

const cats = Object.entries(categoryMeta).slice(0, 6)

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto w-full max-w-2xl px-4 py-16">
        <div className="mb-10 flex flex-col gap-4">
          <span className="flex size-12 items-center justify-center rounded-2xl bg-primary">
            <Zap className="size-6 text-primary-foreground" />
          </span>
          <h1 className="text-3xl font-bold text-foreground md:text-4xl">About PrimeStack</h1>
          <p className="text-lg leading-relaxed text-muted-foreground">
            A growing library of free calculators for people who want to optimize every aspect of their life — from the gym to the bank account.
          </p>
        </div>

        <div className="mb-8 rounded-xl border border-border bg-card p-6">
          <p className="leading-relaxed text-foreground">
            Fitness. Looks. Finance. Sleep. Self-improvement. Every domain has dozens of questions
            that need numbers.{" "}
            <span className="font-medium text-primary">PrimeStack gives you the answers, fast.</span>
          </p>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            {toolRegistry.length}+ tools across {Object.keys(categoryMeta).length} categories —
            and growing. No signup. No premium tier. No dark patterns. Just tools that work.
          </p>
        </div>

        <div className="mb-8 grid gap-3 sm:grid-cols-3">
          {values.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex flex-col gap-2 rounded-xl border border-border bg-card p-4">
              <Icon className="size-5 text-primary" />
              <p className="text-sm font-semibold text-foreground">{title}</p>
              <p className="text-xs text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>

        <div className="mb-8">
          <p className="mb-3 text-sm font-semibold text-foreground">Browse categories</p>
          <div className="flex flex-wrap gap-2">
            {cats.map(([slug, meta]) => (
              <Link
                key={slug}
                href={`/categories/${slug}`}
                className="flex items-center gap-1 rounded-full border border-border bg-muted px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
              >
                {meta.label}
                <ArrowRight className="size-3" />
              </Link>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-primary/20 bg-primary/5 p-6">
          <p className="font-semibold text-foreground">Support the project</p>
          <p className="mt-1.5 text-sm text-muted-foreground">
            PrimeStack is free to use and always will be. If it helped you, consider buying me a
            coffee — it keeps the servers running and new tools coming.
          </p>
          <a
            href="https://buymeacoffee.com/primestack"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <Coffee className="size-4" />
            Buy me a coffee
          </a>
        </div>
      </main>
    </>
  )
}
