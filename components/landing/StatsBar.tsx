import { BarChart3, Zap, Shield, Unlock } from "lucide-react"
import { toolRegistry, categoryMeta } from "@/lib/tools/registry"

const stats = [
  { icon: BarChart3, value: `${toolRegistry.length}+`, label: "Free Tools" },
  { icon: Zap, value: `${Object.keys(categoryMeta).length}`, label: "Categories" },
  { icon: Shield, value: "100%", label: "Free Forever" },
  { icon: Unlock, value: "Zero", label: "Signup Required" },
]

export function StatsBar() {
  return (
    <div className="border-y border-border bg-muted/20 px-4 py-4">
      <div className="mx-auto grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4">
        {stats.map(({ icon: Icon, value, label }) => (
          <div key={label} className="flex items-center gap-2.5">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
              <Icon className="size-4 text-primary" />
            </span>
            <div>
              <p className="text-sm font-bold text-foreground">{value}</p>
              <p className="text-xs text-muted-foreground">{label}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
