import { Link } from "@/i18n/navigation"
import { ArrowRight } from "lucide-react"
import { getTranslations } from "next-intl/server"
import { getMessages } from "next-intl/server"
import { Badge } from "@/components/ui/badge"
import { getTrendingTools } from "@/lib/tools/utils"
import { getToolTitle, getToolDescription, extractToolMessages } from "@/lib/tools/i18n"

export async function FeaturedTools() {
  const t = await getTranslations("featured")
  const tCat = await getTranslations("categoryLabels")
  const messages = await getMessages()
  const toolMessages = extractToolMessages(messages as Record<string, unknown>)
  const tools = getTrendingTools(6)

  return (
    <section className="px-4 py-12">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-foreground">{t("title")}</h2>
          <Link
            href="/categories/fitness"
            className="flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            {t("viewAll")} <ArrowRight className="size-3.5" />
          </Link>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool) => (
              <Link
                key={tool.slug}
                href={`/${tool.slug}`}
                className="group flex flex-col gap-3 rounded-xl border border-border bg-card p-5 transition-all hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5"
              >
                <div className="flex items-start justify-between gap-2">
                  <Badge variant="secondary" className="text-xs font-normal">
                    {tCat(tool.category)}
                  </Badge>
                  {tool.trending && (
                    <Badge className="bg-primary/15 text-primary text-xs font-normal hover:bg-primary/20">
                      {t("trending")}
                    </Badge>
                  )}
                </div>

                <div>
                  <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                    {getToolTitle(tool, toolMessages)}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                    {getToolDescription(tool, toolMessages)}
                  </p>
                </div>

                <span className="flex items-center gap-1 text-xs font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
                  {t("useTool")} <ArrowRight className="size-3" />
                </span>
              </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
