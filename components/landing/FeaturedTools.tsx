import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { getTrendingTools } from "@/lib/tools/utils"
import { categoryMeta } from "@/lib/tools/registry"

export function FeaturedTools() {
  const tools = getTrendingTools(6)

  return (
    <section className="px-4 py-12">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-foreground">Trending Tools</h2>
          <Link
            href="/categories/fitness"
            className="flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            View all <ArrowRight className="size-3.5" />
          </Link>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool) => {
            const cat = categoryMeta[tool.category]
            return (
              <Link
                key={tool.slug}
                href={`/${tool.slug}`}
                className="group flex flex-col gap-3 rounded-xl border border-border bg-card p-5 transition-all hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5"
              >
                <div className="flex items-start justify-between gap-2">
                  <Badge variant="secondary" className="text-xs font-normal">
                    {cat?.label ?? tool.category}
                  </Badge>
                  {tool.trending && (
                    <Badge className="bg-primary/15 text-primary text-xs font-normal hover:bg-primary/20">
                      Trending
                    </Badge>
                  )}
                </div>

                <div>
                  <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                    {tool.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                    {tool.description}
                  </p>
                </div>

                <span className="flex items-center gap-1 text-xs font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
                  Use tool <ArrowRight className="size-3" />
                </span>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
