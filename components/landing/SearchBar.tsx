"use client"

import { useState, useMemo, useRef, useEffect, useCallback } from "react"
import { useRouter } from "@/i18n/navigation"
import { Search, X, ArrowRight, TrendingUp, Clock } from "lucide-react"
import { useTranslations, useMessages } from "next-intl"
import { cn } from "@/lib/utils"
import { searchTools, getTrendingTools, getToolBySlug } from "@/lib/tools/utils"
import { categoryMeta } from "@/lib/tools/registry"
import { getToolTitle, getToolDescription, extractToolMessages } from "@/lib/tools/i18n"
import type { Tool } from "@/lib/tools/types"

function Highlight({ text, query }: { text: string; query: string }) {
  if (!query.trim()) return <>{text}</>
  const idx = text.toLowerCase().indexOf(query.toLowerCase())
  if (idx === -1) return <>{text}</>
  return (
    <>
      {text.slice(0, idx)}
      <mark className="rounded bg-primary/20 px-0.5 text-foreground not-italic">
        {text.slice(idx, idx + query.length)}
      </mark>
      {text.slice(idx + query.length)}
    </>
  )
}

export function SearchBar() {
  const t = useTranslations("search")
  const tCat = useTranslations("categoryLabels")
  const messages = useMessages()
  const toolMessages = extractToolMessages(messages as Record<string, unknown>)
  const [query, setQuery] = useState("")
  const [open, setOpen] = useState(false)
  const [cursor, setCursor] = useState(-1)
  const [recentTools, setRecentTools] = useState<Tool[]>([])
  const router = useRouter()
  const containerRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLUListElement>(null)

  const results = useMemo(
    () => (query.trim().length > 0 ? searchTools(query).slice(0, 8) : []),
    [query],
  )
  const trending = useMemo(() => getTrendingTools(6), [])

  useEffect(() => {
    if (!open) return
    try {
      const slugs: string[] = JSON.parse(localStorage.getItem("pstack-recent") ?? "[]")
      const tools = slugs.map((s) => getToolBySlug(s)).filter((t): t is Tool => !!t)
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setRecentTools(tools)
    } catch {}
  }, [open])

  const emptyItems = useMemo(() => {
    const recentSlugs = new Set(recentTools.map((t) => t.slug))
    return [
      ...recentTools,
      ...trending.filter((t) => !recentSlugs.has(t.slug)),
    ].slice(0, 8)
  }, [recentTools, trending])

  const items: Tool[] = query.trim().length > 0 ? results : emptyItems
  const showDropdown = open

  const navigate = useCallback(
    (slug: string) => {
      setOpen(false)
      setQuery("")
      router.push(`/${slug}`)
    },
    [router],
  )

  useEffect(() => {
    function onOutside(e: MouseEvent) {
      if (!containerRef.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener("mousedown", onOutside)
    return () => document.removeEventListener("mousedown", onOutside)
  }, [])

  useEffect(() => {
    if (cursor < 0 || !listRef.current) return
    const el = listRef.current.children[cursor] as HTMLElement | undefined
    el?.scrollIntoView({ block: "nearest" })
  }, [cursor])

  function onKeyDown(e: React.KeyboardEvent) {
    if (!showDropdown) return
    if (e.key === "ArrowDown") {
      e.preventDefault()
      setCursor((c) => Math.min(c + 1, items.length - 1))
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      setCursor((c) => Math.max(c - 1, -1))
    } else if (e.key === "Enter") {
      const target = cursor >= 0 ? items[cursor] : items[0]
      if (target) navigate(target.slug)
    } else if (e.key === "Escape") {
      setOpen(false)
      inputRef.current?.blur()
    }
  }

  return (
    <section className="px-4 pb-6">
      <div ref={containerRef} className="relative mx-auto max-w-2xl">
        <div
          className={cn(
            "flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 transition-all duration-150",
            open && "border-primary/50 ring-2 ring-primary/10",
          )}
        >
          <Search className={cn("size-4 shrink-0 transition-colors", open ? "text-primary" : "text-muted-foreground")} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setCursor(-1) }}
            onFocus={() => setOpen(true)}
            onKeyDown={onKeyDown}
            placeholder={t("placeholder")}
            className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => { setQuery(""); setCursor(-1); inputRef.current?.focus() }}
              className="rounded-md p-0.5 text-muted-foreground transition-colors hover:text-foreground"
              aria-label={t("clearSearch")}
            >
              <X className="size-4" />
            </button>
          )}
        </div>

        {showDropdown && (
          <div className="absolute left-0 right-0 top-full z-50 mt-1.5 overflow-hidden rounded-xl border border-border bg-card shadow-xl">
            <div className="flex items-center justify-between px-4 pt-3 pb-1.5">
              {query.trim().length === 0 ? (
                <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {recentTools.length > 0 ? (
                    <><Clock className="size-3" /> {t("recentlyVisited")}</>
                  ) : (
                    <><TrendingUp className="size-3" /> {t("trendingTools")}</>
                  )}
                </p>
              ) : (
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {t("results", { count: results.length })}
                </p>
              )}
              <kbd className="hidden rounded border border-border bg-muted px-1.5 py-0.5 text-xs text-muted-foreground sm:inline">
                ↑↓ · Enter
              </kbd>
            </div>

            {items.length > 0 ? (
              <ul ref={listRef} className="max-h-72 overflow-y-auto pb-2">
                {items.map((tool, i) => {
                  const cat = categoryMeta[tool.category]
                  const isFirstTrending =
                    query.trim().length === 0 &&
                    recentTools.length > 0 &&
                    i === recentTools.length
                  return (
                    <li key={tool.slug}>
                      {isFirstTrending && (
                        <div className="flex items-center gap-1.5 border-t border-border px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                          <TrendingUp className="size-3" /> {t("trending")}
                        </div>
                      )}
                      <button
                        type="button"
                        onMouseDown={() => navigate(tool.slug)}
                        onMouseEnter={() => setCursor(i)}
                        className={cn(
                          "flex w-full items-center gap-3 px-4 py-2.5 text-left transition-colors",
                          i === cursor ? "bg-primary/10" : "hover:bg-muted/40",
                        )}
                      >
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-medium text-foreground">
                            <Highlight text={getToolTitle(tool, toolMessages)} query={query} />
                          </p>
                          <p className="truncate text-xs text-muted-foreground">
                            <Highlight text={getToolDescription(tool, toolMessages)} query={query} />
                          </p>
                        </div>
                        <div className="flex shrink-0 items-center gap-2">
                          <span className="text-xs text-muted-foreground">
                            {tCat(tool.category)}
                          </span>
                          <ArrowRight className={cn("size-3.5 transition-colors", i === cursor ? "text-primary" : "text-muted-foreground")} />
                        </div>
                      </button>
                    </li>
                  )
                })}
              </ul>
            ) : (
              <div className="px-4 py-5 text-center">
                <p className="text-sm text-muted-foreground">
                  {t("noResults", { query })}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">{t("noResultsHint")}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
