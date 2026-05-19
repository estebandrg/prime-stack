import Link from "next/link"
import {
  Dumbbell,
  Sparkles,
  Apple,
  Brain,
  TrendingUp,
  Users,
  Bot,
  BookOpen,
  Wrench,
  Flame,
} from "lucide-react"
import { categoryMeta } from "@/lib/tools/registry"
import { toolRegistry } from "@/lib/tools/registry"
import type { ToolCategory } from "@/lib/tools/types"

const iconMap: Record<string, React.ElementType> = {
  Dumbbell,
  Sparkles,
  Apple,
  Brain,
  TrendingUp,
  Users,
  Bot,
  BookOpen,
  Wrench,
  Flame,
}

const categories = Object.entries(categoryMeta) as [ToolCategory, (typeof categoryMeta)[string]][]

function getCategoryCount(cat: ToolCategory) {
  return toolRegistry.filter((t) => t.category === cat).length
}

export function CategoryGrid() {
  return (
    <section className="px-4 py-12">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-6 text-xl font-semibold text-foreground">Browse by Category</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {categories.map(([slug, meta]) => {
            const Icon = iconMap[meta.icon] ?? Dumbbell
            const count = getCategoryCount(slug)
            return (
              <Link
                key={slug}
                href={`/categories/${slug}`}
                className="group flex flex-col gap-3 rounded-xl border border-border bg-card p-4 transition-all hover:border-primary/40 hover:bg-primary/5"
              >
                <span className="flex size-9 items-center justify-center rounded-lg bg-primary/10 transition-colors group-hover:bg-primary/20">
                  <Icon className="size-4 text-primary" />
                </span>
                <div>
                  <p className="text-sm font-medium text-foreground">{meta.label}</p>
                  {count > 0 && (
                    <p className="text-xs text-muted-foreground">{count} tools</p>
                  )}
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
