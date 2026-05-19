import { Navbar } from "@/components/layout/Navbar"
import { Hero } from "@/components/landing/Hero"
import { StatsBar } from "@/components/landing/StatsBar"
import { SearchBar } from "@/components/landing/SearchBar"
import { CategoryGrid } from "@/components/landing/CategoryGrid"
import { ToolOfDay } from "@/components/landing/ToolOfDay"
import { FeaturedTools } from "@/components/landing/FeaturedTools"
import { AllToolsSection } from "@/components/landing/AllToolsSection"

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <StatsBar />
        <SearchBar />
        <CategoryGrid />
        <ToolOfDay />
        <FeaturedTools />
        <AllToolsSection />
      </main>
    </>
  )
}
