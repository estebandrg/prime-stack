import type { Metadata } from "next"
import { Zap, Target, Shield, Gauge, Coffee, ArrowRight } from "lucide-react"
import { getTranslations } from "next-intl/server"
import { Link } from "@/i18n/navigation"
import { Navbar } from "@/components/layout/Navbar"
import { toolRegistry, categoryMeta } from "@/lib/tools/registry"

export const metadata: Metadata = {
  title: "About",
  description: "PrimeStack is a free library of 100+ calculators and tools for fitness, looksmaxxing, finance and self-improvement. No signup, no BS.",
}

const cats = Object.entries(categoryMeta).slice(0, 6)

export default async function AboutPage() {
  const t = await getTranslations("about")
  const tCat = await getTranslations("categoryLabels")
  const values = [
    { icon: Target, title: t("valueTitle1"), desc: t("valueDesc1") },
    { icon: Shield, title: t("valueTitle2"), desc: t("valueDesc2") },
    { icon: Gauge,  title: t("valueTitle3"), desc: t("valueDesc3") },
  ]
  return (
    <>
      <Navbar />
      <main className="mx-auto w-full max-w-2xl px-4 py-16">
        <div className="mb-10 flex flex-col gap-4">
          <span className="flex size-12 items-center justify-center rounded-2xl bg-primary">
            <Zap className="size-6 text-primary-foreground" />
          </span>
          <h1 className="text-3xl font-bold text-foreground md:text-4xl">{t("title")}</h1>
          <p className="text-lg leading-relaxed text-muted-foreground">
            {t("subtitle")}
          </p>
        </div>

        <div className="mb-8 rounded-xl border border-border bg-card p-6">
          <p className="leading-relaxed text-foreground">
            {t("body1")}{" "}
            <span className="font-medium text-primary">{t("body1Highlight")}</span>
          </p>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            {t("body2", { count: toolRegistry.length, cats: Object.keys(categoryMeta).length })}
          </p>
        </div>

        <div className="mb-8 grid gap-3 sm:grid-cols-3">
          {values.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex flex-col gap-2 rounded-xl border border-border bg-card p-4">
              <Icon className="size-5 text-primary" />
              <p className="text-sm font-semibold text-foreground">{title}</p>
              <p className="text-xs text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>

        <div className="mb-8">
          <p className="mb-3 text-sm font-semibold text-foreground">{t("browseCategories")}</p>
          <div className="flex flex-wrap gap-2">
            {cats.map(([slug]) => (
              <Link
                key={slug}
                href={`/categories/${slug}`}
                className="flex items-center gap-1 rounded-full border border-border bg-muted px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
              >
                {tCat(slug)}
                <ArrowRight className="size-3" />
              </Link>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-primary/20 bg-primary/5 p-6">
          <p className="font-semibold text-foreground">{t("supportTitle")}</p>
          <p className="mt-1.5 text-sm text-muted-foreground">
            {t("supportDesc")}
          </p>
          <a
            href="https://buymeacoffee.com/primestack"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <Coffee className="size-4" />
            {t("buyMeCoffee")}
          </a>
        </div>
      </main>
    </>
  )
}
