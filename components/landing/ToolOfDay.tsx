import { Link } from "@/i18n/navigation"
import { Flame, ArrowRight } from "lucide-react"
import { getTranslations } from "next-intl/server"
import { getMessages } from "next-intl/server"
import { toolRegistry, categoryMeta } from "@/lib/tools/registry"
import { getToolTitle, getToolDescription, extractToolMessages } from "@/lib/tools/i18n"

const _trending = toolRegistry.filter((t) => t.trending)
const _dayOfYear = Math.floor(
  (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86_400_000,
)

export async function ToolOfDay() {
  const t = await getTranslations("toolOfDay")
  const tCat = await getTranslations("categoryLabels")
  const messages = await getMessages()
  const toolMessages = extractToolMessages(messages as Record<string, unknown>)
  const tool = _trending[_dayOfYear % _trending.length]
  const cat = categoryMeta[tool.category]

  return (
    <section className="px-4 py-3">
      <div className="mx-auto max-w-6xl">
        <Link
          href={`/${tool.slug}`}
          className="group flex flex-col gap-4 rounded-xl border border-primary/20 bg-gradient-to-br from-primary/8 via-primary/4 to-transparent p-6 transition-all hover:border-primary/50 hover:from-primary/12 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="flex items-center gap-1.5 rounded-full bg-primary/15 px-2.5 py-0.5 text-xs font-semibold text-primary">
                <Flame className="size-3" />
                {t("editorsPick")}
              </span>
              {cat && (
                <span className="text-xs text-muted-foreground">{tCat(tool.category)}</span>
              )}
            </div>
            <h3 className="text-xl font-bold text-foreground transition-colors group-hover:text-primary">
              {getToolTitle(tool, toolMessages)}
            </h3>
            <p className="max-w-lg text-sm text-muted-foreground">{getToolDescription(tool, toolMessages)}</p>
          </div>
          <div className="shrink-0">
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-primary/30 bg-primary/10 px-5 py-2.5 text-sm font-semibold text-primary transition-all group-hover:bg-primary group-hover:text-primary-foreground">
              {t("tryItNow")}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </div>
        </Link>
      </div>
    </section>
  )
}
