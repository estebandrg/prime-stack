import { notFound } from "next/navigation"
import { toolRegistry } from "@/lib/tools/registry"
import { buildMetadata } from "@/lib/seo/metadata"
import { ToolPage } from "@/components/tools/ToolPage"
import { Navbar } from "@/components/layout/Navbar"

type Props = { params: Promise<{ locale: string; slug: string }> }

export async function generateStaticParams() {
  return toolRegistry.map((tool) => ({ slug: tool.slug }))
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const tool = toolRegistry.find((t) => t.slug === slug)
  if (!tool) return {}
  return buildMetadata(tool)
}

export default async function Page({ params }: Props) {
  const { slug } = await params
  const tool = toolRegistry.find((t) => t.slug === slug)
  if (!tool) notFound()

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <ToolPage tool={tool} />
      </main>
    </>
  )
}
