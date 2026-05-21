"use client"

import { useState, useMemo, useEffect } from "react"
import { Info, TrendingDown, TrendingUp, ChevronDown, Share2, Check, RotateCcw } from "lucide-react"
import { useTranslations, useMessages, useLocale } from "next-intl"
import { cn } from "@/lib/utils"
import { evaluateFormula } from "@/lib/tools/formulas"
import { usePersistedValues } from "@/hooks/usePersistedValues"
import { useCountUp } from "@/hooks/useCountUp"
import { getStaticOptionLabel, getStaticFormulaDesc } from "@/lib/tools/static-translations"
import type { Tool, ToolInput, FormulaResult } from "@/lib/tools/types"

// ── Unit conversion ────────────────────────────────────────────────────────────
const CONVERTIBLE = ["kg", "cm"] as const
type CUnit = (typeof CONVERTIBLE)[number]

function isCUnit(unit?: string): unit is CUnit {
  return CONVERTIBLE.includes(unit as CUnit)
}
function toImperial(n: number, u: CUnit) {
  return Math.round((u === "kg" ? n * 2.2046 : n * 0.3937) * 10) / 10
}
function toMetric(n: number, u: CUnit) {
  return Math.round((u === "kg" ? n / 2.2046 : n / 0.3937) * 10) / 10
}
function imperialLabel(u: CUnit) {
  return u === "kg" ? "lbs" : "in"
}

// ── Input sub-components ───────────────────────────────────────────────────────
function ToggleField({ input, value, onChange }: { input: ToolInput; value: string | number; onChange: (v: string | number) => void }) {
  return (
    <div className="flex rounded-lg bg-muted p-1">
      {input.options?.map((opt) => (
        <button
          key={String(opt.value)}
          type="button"
          onClick={() => onChange(opt.value)}
          className={cn(
            "flex-1 rounded-md px-4 py-2.5 text-sm font-semibold transition-all",
            String(value) === String(opt.value)
              ? "bg-primary text-primary-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          {opt.label}
        </button>
      ))}
    </div>
  )
}

function SelectField({ input, value, onChange }: { input: ToolInput; value: string | number; onChange: (v: string | number) => void }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {input.label}
      </label>
      <div className="relative">
        <select
          value={String(value)}
          onChange={(e) => onChange(e.target.value)}
          className="w-full appearance-none rounded-lg border border-input bg-muted px-3 py-3 pr-8 text-sm text-foreground outline-none transition-colors focus:border-primary/50"
        >
          {input.options?.map((opt) => (
            <option key={String(opt.value)} value={String(opt.value)}>
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
      </div>
    </div>
  )
}

function NumberField({ input, value, displayUnit, onChange }: {
  input: ToolInput
  value: string | number
  displayUnit?: string
  onChange: (v: string | number) => void
}) {
  const unit = displayUnit ?? input.unit
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {input.label}{unit ? ` (${unit})` : ""}
      </label>
      <input
        type="number"
        value={value}
        min={input.min}
        max={input.max}
        step={input.step ?? 1}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-lg border border-input bg-muted px-3 py-3 text-sm text-foreground outline-none transition-colors focus:border-primary/50 [&::-webkit-inner-spin-button]:opacity-60 [&::-webkit-outer-spin-button]:opacity-60"
      />
    </div>
  )
}

// ── Share button ───────────────────────────────────────────────────────────────
function ShareButton({ tool, result }: { tool: Tool; result: FormulaResult }) {
  const t = useTranslations("calculator")
  const [state, setState] = useState<"idle" | "copied">("idle")

  async function share() {
    const url = window.location.href
    const text = `${tool.title}: ${result.primary.value} ${result.primary.label}`
    if (typeof navigator.share === "function") {
      try { await navigator.share({ title: tool.title, text, url }); return } catch {}
    }
    try {
      await navigator.clipboard.writeText(url)
      setState("copied")
      setTimeout(() => setState("idle"), 2000)
    } catch {}
  }

  return (
    <button
      type="button"
      onClick={share}
      className="flex shrink-0 items-center gap-1.5 rounded-lg border border-border bg-muted/50 px-3 py-1.5 text-xs font-medium text-muted-foreground transition-all hover:border-primary/40 hover:text-primary"
    >
      {state === "copied" ? <Check className="size-3.5 text-primary" /> : <Share2 className="size-3.5" />}
      {state === "copied" ? t("copied") : t("share")}
    </button>
  )
}

// ── Animated primary value ─────────────────────────────────────────────────────
function AnimatedValue({ value }: { value: number | string }) {
  const animated = useCountUp(typeof value === "number" ? value : 0)
  return <>{typeof value === "number" ? animated : value}</>
}

// ── Results panel ──────────────────────────────────────────────────────────────
function ResultsPanel({ result, tool, translatedTitle }: { result: FormulaResult; tool: Tool; translatedTitle: string }) {
  const locale = useLocale()
  const messages = useMessages()
  const fl = (messages.formulaLabels as Record<string, string>) ?? {}
  const tLabel = (s: string) => fl[s] ?? getStaticFormulaDesc(s, locale)

  const twoCol = (result.secondary?.length ?? 0) === 2
  return (
    <div className="flex flex-col gap-3">
      <div className="rounded-xl border border-border bg-card p-5">
        <div className="mb-4 flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="font-semibold text-foreground">{tLabel(result.primary.title ?? translatedTitle)}</p>
            {result.primary.subtitle && (
              <p className="mt-0.5 text-sm text-muted-foreground">{tLabel(result.primary.subtitle)}</p>
            )}
          </div>
          <ShareButton tool={tool} result={result} />
        </div>

        <div className="flex items-end gap-2.5">
          <p className="text-5xl font-bold leading-none tabular-nums text-primary">
            <AnimatedValue value={result.primary.value} />
          </p>
          <p className="mb-0.5 text-sm font-medium uppercase tracking-widest text-muted-foreground">
            {tLabel(result.primary.label)}
          </p>
        </div>

        <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-muted">
          <div className="h-full w-3/5 rounded-full bg-primary transition-all duration-700" />
        </div>
      </div>

      {result.secondary && result.secondary.length > 0 && (
        <div className={cn("grid gap-3", twoCol ? "grid-cols-2" : "grid-cols-1")}>
          {result.secondary.map((item, i) => {
            const Icon = twoCol ? [TrendingDown, TrendingUp][i] ?? null : null
            return (
              <div key={i} className="rounded-xl border border-border bg-card p-4">
                <p className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
                  {Icon && <Icon className="size-4 text-muted-foreground" />}
                  {tLabel(item.label)}
                </p>
                {item.sublabel && (
                  <p className="mt-0.5 text-xs text-muted-foreground">{tLabel(item.sublabel)}</p>
                )}
                <p className="mt-2 text-2xl font-bold tabular-nums text-foreground">
                  {typeof item.value === "number" ? item.value.toLocaleString() : item.value}
                </p>
              </div>
            )
          })}
        </div>
      )}

      {result.description && (
        <div className="flex gap-3 rounded-xl border border-border bg-muted/30 p-4">
          <Info className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
          <p className="text-sm italic text-muted-foreground">{tLabel(result.description)}</p>
        </div>
      )}
    </div>
  )
}

// ── Reset button ───────────────────────────────────────────────────────────────
function ResetButton({ onClick }: { onClick: () => void }) {
  const t = useTranslations("calculator")
  return (
    <button
      type="button"
      onClick={onClick}
      className="mt-auto flex items-center justify-center gap-2 rounded-lg border border-border px-4 py-3 text-sm font-medium text-muted-foreground transition-colors hover:border-primary/30 hover:text-foreground"
    >
      <RotateCcw className="size-3.5" />
      {t("resetDefaults")}
    </button>
  )
}

// ── Empty results ───────────────────────────────────────────────────────────────
function EmptyResults() {
  const t = useTranslations("calculator")
  return (
    <div className="flex items-center justify-center rounded-xl border border-dashed border-border p-10 text-sm text-muted-foreground">
      {t("fillDetails")}
    </div>
  )
}

// ── Main component ─────────────────────────────────────────────────────────────
export function CalculatorTool({ tool }: { tool: Tool }) {
  const locale = useLocale()
  const messages = useMessages()
  const inputMessages = (messages.toolInputs as Record<string, string>) ?? {}
  const toolDataMessages = (messages.toolData as Record<string, { title?: string }>) ?? {}
  const translatedTitle = toolDataMessages[tool.slug]?.title ?? tool.title

  function translateInput(input: ToolInput): ToolInput {
    const label = inputMessages[input.id] ?? input.label
    const options = input.options?.map((opt) => ({
      ...opt,
      label: inputMessages[opt.label.toLowerCase()] ?? getStaticOptionLabel(opt.label, locale),
    }))
    return { ...input, label, ...(options ? { options } : {}) }
  }

  const initialValues = useMemo(() => {
    const vals: Record<string, string | number> = {}
    for (const input of tool.inputs ?? []) {
      vals[input.id] =
        input.defaultValue ??
        (input.type === "select" || input.type === "toggle" ? (input.options?.[0]?.value ?? "") : 0)
    }
    return vals
  }, [tool.inputs])

  const [values, setValues] = usePersistedValues(tool.slug, initialValues)

  const [unitSystem, setUnitSystem] = useState<"metric" | "imperial">(() => {
    if (typeof window === "undefined") return "metric"
    return (localStorage.getItem("pstack-units") as "metric" | "imperial") ?? "metric"
  })

  useEffect(() => {
    try { localStorage.setItem("pstack-units", unitSystem) } catch {}
  }, [unitSystem])

  useEffect(() => {
    try {
      const prev: string[] = JSON.parse(localStorage.getItem("pstack-recent") ?? "[]")
      const next = [tool.slug, ...prev.filter((s) => s !== tool.slug)].slice(0, 6)
      localStorage.setItem("pstack-recent", JSON.stringify(next))
    } catch {}
  }, [tool.slug])

  const hasUnitToggle = useMemo(
    () => (tool.inputs ?? []).some((i) => isCUnit(i.unit)),
    [tool.inputs],
  )

  const displayValues = useMemo(() => {
    if (unitSystem === "metric") return values
    const r = { ...values }
    for (const input of tool.inputs ?? []) {
      if (isCUnit(input.unit)) {
        const n = parseFloat(String(values[input.id]))
        if (!isNaN(n)) r[input.id] = toImperial(n, input.unit)
      }
    }
    return r
  }, [values, unitSystem, tool.inputs])

  const numericValues = useMemo(() => {
    const r: Record<string, number> = {}
    for (const [k, v] of Object.entries(values)) r[k] = parseFloat(String(v)) || 0
    return r
  }, [values])

  const result = useMemo(() => {
    if (!tool.formula) return null
    return evaluateFormula(tool.formula, numericValues)
  }, [tool.formula, numericValues])

  function setField(id: string, unit: string | undefined, v: string | number) {
    if (unitSystem === "imperial" && isCUnit(unit)) {
      const n = parseFloat(String(v))
      if (!isNaN(n)) { setValues((p) => ({ ...p, [id]: toMetric(n, unit) })); return }
    }
    setValues((p) => ({ ...p, [id]: v }))
  }

  const toggles = (tool.inputs ?? []).filter((i) => i.type === "toggle").map(translateInput)
  const rest = (tool.inputs ?? []).filter((i) => i.type !== "toggle").map(translateInput)

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {/* inputs */}
      <div className="flex flex-col gap-4 rounded-xl border border-border bg-card p-5">
        {hasUnitToggle && (
          <div className="flex justify-end">
            <div className="flex rounded-md bg-muted p-0.5 text-xs">
              {(["metric", "imperial"] as const).map((sys) => (
                <button
                  key={sys}
                  type="button"
                  onClick={() => setUnitSystem(sys)}
                  className={cn(
                    "rounded px-2.5 py-1 font-medium transition-all",
                    unitSystem === sys
                      ? "bg-card text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {sys === "metric" ? "kg / cm" : "lbs / in"}
                </button>
              ))}
            </div>
          </div>
        )}

        {toggles.map((input) => (
          <ToggleField
            key={input.id}
            input={input}
            value={values[input.id]}
            onChange={(v) => setField(input.id, input.unit, v)}
          />
        ))}

        {rest.map((input) => {
          const dUnit = unitSystem === "imperial" && isCUnit(input.unit) ? imperialLabel(input.unit) : input.unit
          if (input.type === "select")
            return (
              <SelectField
                key={input.id}
                input={input}
                value={values[input.id]}
                onChange={(v) => setField(input.id, input.unit, v)}
              />
            )
          return (
            <NumberField
              key={input.id}
              input={input}
              value={displayValues[input.id]}
              displayUnit={dUnit}
              onChange={(v) => setField(input.id, input.unit, v)}
            />
          )
        })}

        <ResetButton onClick={() => setValues({ ...initialValues })} />
      </div>

      {/* results */}
      {result ? (
        <ResultsPanel result={result} tool={tool} translatedTitle={translatedTitle} />
      ) : (
        <EmptyResults />
      )}
    </div>
  )
}
