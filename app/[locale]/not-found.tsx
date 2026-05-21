import { getTranslations } from "next-intl/server"
import { Link } from "@/i18n/navigation"
import { Navbar } from "@/components/layout/Navbar"
import { SearchBar } from "@/components/landing/SearchBar"

export default async function NotFound() {
  const t = await getTranslations("notFound")
  return (
    <>
      <Navbar />
      <main className="flex flex-1 flex-col items-center justify-center px-4 py-20 text-center">
        <p className="text-[7rem] font-bold leading-none text-primary opacity-20">404</p>
        <h1 className="mt-2 text-2xl font-bold text-foreground">{t("title")}</h1>
        <p className="mt-2 text-muted-foreground">{t("desc")}</p>
        <div className="mt-8 w-full max-w-xl">
          <SearchBar />
        </div>
        <Link
          href="/"
          className="mt-2 text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
        >
          {t("backHome")}
        </Link>
      </main>
    </>
  )
}
