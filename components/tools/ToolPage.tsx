import { Link } from "@/i18n/navigation"
import { ChevronRight, Calculator } from "lucide-react"
import { getTranslations, getMessages } from "next-intl/server"
import { CalculatorTool } from "./CalculatorTool"
import { AdPlaceholder } from "./AdPlaceholder"
import { getRelatedTools } from "@/lib/tools/utils"
import { getToolTitle, getToolDescription, extractToolMessages } from "@/lib/tools/i18n"
import type { Tool } from "@/lib/tools/types"

interface Props {
  tool: Tool
}

export async function ToolPage({ tool }: Props) {
  const t = await getTranslations("calculator")
  const tCat = await getTranslations("categoryLabels")
  const messages = await getMessages()
  const toolMessages = extractToolMessages(messages as Record<string, unknown>)
  const relatedTools = getRelatedTools(tool)

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-8">
      <nav className="mb-8 flex items-center gap-1 text-sm text-muted-foreground">
        <Link href="/" className="hover:text-foreground">{t("home")}</Link>
        <ChevronRight className="size-3.5" />
        <Link href={`/categories/${tool.category}`} className="hover:text-foreground">
          {tCat(tool.category)}
        </Link>
        <ChevronRight className="size-3.5" />
        <span className="text-foreground">{getToolTitle(tool, toolMessages)}</span>
      </nav>

      <div className="mb-8 text-center">
        <div className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          <Calculator className="size-3" />
          {t("precisionCalculator")}
        </div>
        <h1 className="text-3xl font-bold text-foreground md:text-4xl">{getToolTitle(tool, toolMessages)}</h1>
        <p className="mx-auto mt-3 max-w-xl text-muted-foreground">{getToolDescription(tool, toolMessages)}</p>
      </div>

      {tool.type === "calculator" && <CalculatorTool tool={tool} />}
      {tool.type !== "calculator" && (
        <div className="rounded-xl border border-dashed border-border p-10 text-center text-sm text-muted-foreground">
          {t("comingSoon")}
        </div>
      )}

      <div className="mt-6">
        <AdPlaceholder />
      </div>

      {relatedTools.length > 0 && (
        <div className="mt-10">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">{t("relatedTools")}</h2>
          <div className="grid gap-2 sm:grid-cols-2 md:grid-cols-3">
            {relatedTools.map((related) => (
              <Link
                key={related.slug}
                href={`/${related.slug}`}
                className="rounded-lg border border-border bg-card px-4 py-3 text-sm font-medium text-foreground transition-colors hover:border-primary/40 hover:bg-primary/5 hover:text-primary"
              >
                {getToolTitle(related, toolMessages)}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
