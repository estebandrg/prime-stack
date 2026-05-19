import type { Metadata } from "next"
import type { Tool } from "@/lib/tools/types"

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? "https://primestack.app"

export function buildMetadata(tool: Tool): Metadata {
  return {
    title: tool.title,
    description: tool.description,
    keywords: tool.keywords,
    openGraph: {
      title: `${tool.title} | PrimeStack`,
      description: tool.description,
      url: `${BASE_URL}/${tool.slug}`,
      type: "website",
      siteName: "PrimeStack",
    },
    twitter: {
      card: "summary_large_image",
      title: `${tool.title} | PrimeStack`,
      description: tool.description,
    },
    alternates: {
      canonical: `${BASE_URL}/${tool.slug}`,
    },
  }
}
