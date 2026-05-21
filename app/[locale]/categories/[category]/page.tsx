import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { ChevronRight, ArrowRight } from "lucide-react"
import { getTranslations, getMessages } from "next-intl/server"
import { Link } from "@/i18n/navigation"
import { Navbar } from "@/components/layout/Navbar"
import { categoryMeta } from "@/lib/tools/registry"
import { getToolsByCategory } from "@/lib/tools/utils"
import { getToolTitle, getToolDescription, extractToolMessages } from "@/lib/tools/i18n"

interface Props {
  params: Promise<{ locale: string; category: string }>
}

export async function generateStaticParams() {
  return Object.keys(categoryMeta).map((category) => ({ category }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params
  const meta = categoryMeta[category]
  if (!meta) return {}
  return {
    title: `${meta.label} Tools — PrimeStack`,
    description: meta.description,
  }
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params
  const meta = categoryMeta[category]
  if (!meta) notFound()

  const t = await getTranslations("categoryPage")
  const tFeatured = await getTranslations("featured")
  const tCat = await getTranslations("categoryLabels")
  const tDesc = await getTranslations("categoryDescriptions")
  const messages = await getMessages()
  const toolMessages = extractToolMessages(messages as Record<string, unknown>)
  const tools = getToolsByCategory(category as Parameters<typeof getToolsByCategory>[0])

  return (
    <>
      <Navbar />
      <main className="mx-auto w-full max-w-6xl px-4 py-8">
        <nav className="mb-8 flex items-center gap-1 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-foreground">{t("home")}</Link>
          <ChevronRight className="size-3.5" />
          <span className="text-foreground">{tCat(category)}</span>
        </nav>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground md:text-4xl">{tCat(category)}</h1>
          <p className="mt-2 text-muted-foreground">{tDesc(category)}</p>
          <p className="mt-1 text-sm text-muted-foreground">{t("toolsAvailable", { count: tools.length })}</p>
        </div>

        {tools.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border p-12 text-center">
            <p className="text-muted-foreground">{t("noTools")}</p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {tools.map((tool) => (
              <Link
                key={tool.slug}
                href={`/${tool.slug}`}
                className="group flex flex-col gap-2 rounded-xl border border-border bg-card p-5 transition-all hover:border-primary/40 hover:bg-primary/5"
              >
                <div className="flex items-start justify-between gap-2">
                  <h2 className="font-semibold text-foreground group-hover:text-primary">{getToolTitle(tool, toolMessages)}</h2>
                  <ArrowRight className="mt-0.5 size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
                </div>
                <p className="text-sm text-muted-foreground line-clamp-2">{getToolDescription(tool, toolMessages)}</p>
                {tool.trending && (
                  <span className="w-fit rounded-full bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary">
                    {tFeatured("trending")}
                  </span>
                )}
              </Link>
            ))}
          </div>
        )}
      </main>
    </>
  )
}
