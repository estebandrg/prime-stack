import Link from "next/link"
import { ChevronRight, Calculator } from "lucide-react"
import { CalculatorTool } from "./CalculatorTool"
import { AdPlaceholder } from "./AdPlaceholder"
import { getRelatedTools } from "@/lib/tools/utils"
import { categoryMeta } from "@/lib/tools/registry"
import type { Tool } from "@/lib/tools/types"

interface Props {
  tool: Tool
}

export function ToolPage({ tool }: Props) {
  const relatedTools = getRelatedTools(tool)
  const cat = categoryMeta[tool.category]

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-8">
      <nav className="mb-8 flex items-center gap-1 text-sm text-muted-foreground">
        <Link href="/" className="hover:text-foreground">Home</Link>
        <ChevronRight className="size-3.5" />
        <Link href={`/categories/${tool.category}`} className="hover:text-foreground">
          {cat?.label ?? tool.category}
        </Link>
        <ChevronRight className="size-3.5" />
        <span className="text-foreground">{tool.title}</span>
      </nav>

      <div className="mb-8 text-center">
        <div className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          <Calculator className="size-3" />
          Precision Calculator
        </div>
        <h1 className="text-3xl font-bold text-foreground md:text-4xl">{tool.title}</h1>
        <p className="mx-auto mt-3 max-w-xl text-muted-foreground">{tool.description}</p>
      </div>

      {tool.type === "calculator" && <CalculatorTool tool={tool} />}
      {tool.type !== "calculator" && (
        <div className="rounded-xl border border-dashed border-border p-10 text-center text-sm text-muted-foreground">
          This tool type is coming soon.
        </div>
      )}

      <div className="mt-6">
        <AdPlaceholder />
      </div>

      {relatedTools.length > 0 && (
        <div className="mt-10">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Related Tools</h2>
          <div className="grid gap-2 sm:grid-cols-2 md:grid-cols-3">
            {relatedTools.map((t) => (
              <Link
                key={t.slug}
                href={`/${t.slug}`}
                className="rounded-lg border border-border bg-card px-4 py-3 text-sm font-medium text-foreground transition-colors hover:border-primary/40 hover:bg-primary/5 hover:text-primary"
              >
                {t.title}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
