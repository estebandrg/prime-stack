import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { toolRegistry } from "@/lib/tools/registry"

const trendingTools = toolRegistry.filter((t) => t.trending).slice(0, 5)

export function Hero() {
  return (
    <section className="relative flex flex-col items-center gap-6 px-4 py-20 text-center md:py-28">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,#0ABC5620,transparent)]" />

      <Badge variant="secondary" className="gap-1.5 text-xs">
        <span className="size-1.5 rounded-full bg-primary" />
        {toolRegistry.length}+ free tools
      </Badge>

      <h1 className="max-w-3xl text-balance text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
        Stack the tools.{" "}
        <span className="text-primary">Build the best version</span>{" "}
        of yourself.
      </h1>

      <p className="max-w-xl text-balance text-base text-muted-foreground md:text-lg">
        Free calculators and tools for fitness, looksmaxxing, finance, self-improvement and more.
        No signup, no BS.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <span className="text-xs text-muted-foreground">Trending:</span>
        {trendingTools.map((tool) => (
          <Link
            key={tool.slug}
            href={`/${tool.slug}`}
            className="rounded-full border border-border bg-muted px-3 py-1 text-xs font-medium text-foreground transition-colors hover:border-primary/50 hover:bg-primary/10 hover:text-primary"
          >
            {tool.title}
          </Link>
        ))}
      </div>
    </section>
  )
}
