import Link from "next/link"
import { Navbar } from "@/components/layout/Navbar"
import { SearchBar } from "@/components/landing/SearchBar"

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="flex flex-1 flex-col items-center justify-center px-4 py-20 text-center">
        <p className="text-[7rem] font-bold leading-none text-primary opacity-20">404</p>
        <h1 className="mt-2 text-2xl font-bold text-foreground">Tool not found</h1>
        <p className="mt-2 text-muted-foreground">
          This one doesn&apos;t exist yet — but maybe search for something close?
        </p>
        <div className="mt-8 w-full max-w-xl">
          <SearchBar />
        </div>
        <Link
          href="/"
          className="mt-2 text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
        >
          Back to home
        </Link>
      </main>
    </>
  )
}
