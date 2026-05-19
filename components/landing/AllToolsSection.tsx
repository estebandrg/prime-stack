import Link from "next/link"
import { ArrowRight, TrendingUp } from "lucide-react"
import { toolRegistry, categoryMeta } from "@/lib/tools/registry"
import type { ToolCategory } from "@/lib/tools/types"

const FEATURED_CATS: ToolCategory[] = ["fitness", "nutrition", "self-improvement", "money"]

export function AllToolsSection() {
  return (
    <section className="border-t border-border px-4 py-12">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-foreground">All Tools</h2>
            <p className="mt-0.5 text-sm text-muted-foreground">{toolRegistry.length} tools across {FEATURED_CATS.length} categories</p>
          </div>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURED_CATS.map((cat) => {
            const meta = categoryMeta[cat]
            const tools = toolRegistry.filter((t) => t.category === cat)
            return (
              <div key={cat}>
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-sm font-semibold text-foreground">{meta?.label}</p>
                  <Link
                    href={`/categories/${cat}`}
                    className="flex items-center gap-0.5 text-xs text-muted-foreground transition-colors hover:text-primary"
                  >
                    All <ArrowRight className="size-3" />
                  </Link>
                </div>
                <ul className="flex flex-col">
                  {tools.map((tool) => (
                    <li key={tool.slug}>
                      <Link
                        href={`/${tool.slug}`}
                        className="group flex items-center gap-2 rounded-lg px-2 py-2 text-sm text-muted-foreground transition-colors hover:bg-primary/5 hover:text-primary"
                      >
                        <ArrowRight className="size-3 shrink-0 opacity-40 transition-opacity group-hover:opacity-100" />
                        <span className="flex-1">{tool.title}</span>
                        {tool.trending && (
                          <TrendingUp className="size-3 shrink-0 text-primary opacity-60" />
                        )}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
