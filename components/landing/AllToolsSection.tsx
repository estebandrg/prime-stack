import { Link } from "@/i18n/navigation"
import { ArrowRight, TrendingUp } from "lucide-react"
import { getTranslations } from "next-intl/server"
import { getMessages } from "next-intl/server"
import { toolRegistry } from "@/lib/tools/registry"
import { getToolTitle, extractToolMessages } from "@/lib/tools/i18n"
import type { ToolCategory } from "@/lib/tools/types"

const FEATURED_CATS: ToolCategory[] = ["fitness", "nutrition", "self-improvement", "money"]

export async function AllToolsSection() {
  const t = await getTranslations("allTools")
  const tCat = await getTranslations("categoryLabels")
  const messages = await getMessages()
  const toolMessages = extractToolMessages(messages as Record<string, unknown>)
  return (
    <section className="border-t border-border px-4 py-12">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-foreground">{t("title")}</h2>
            <p className="mt-0.5 text-sm text-muted-foreground">{t("subtitle", { tools: toolRegistry.length, cats: FEATURED_CATS.length })}</p>
          </div>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURED_CATS.map((cat) => {
            const tools = toolRegistry.filter((tool) => tool.category === cat)
            return (
              <div key={cat}>
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-sm font-semibold text-foreground">{tCat(cat)}</p>
                  <Link
                    href={`/categories/${cat}`}
                    className="flex items-center gap-0.5 text-xs text-muted-foreground transition-colors hover:text-primary"
                  >
                    {t("all")} <ArrowRight className="size-3" />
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
                        <span className="flex-1">{getToolTitle(tool, toolMessages)}</span>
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
