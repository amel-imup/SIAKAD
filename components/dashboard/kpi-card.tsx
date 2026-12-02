import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

export function KpiCard({
  title,
  value,
  subtitle,
  icon: Icon,
  className,
  children,
  accent = "emerald",
}: {
  title: string
  value: React.ReactNode
  subtitle?: React.ReactNode
  icon: React.ComponentType<{ className?: string }>
  className?: string
  children?: React.ReactNode
  accent?: "emerald" | "navy" | "amber" | "sky"
}) {
  const accentClasses = {
    emerald: "bg-emerald-600/10 text-emerald-700 dark:text-emerald-400",
    navy: "bg-navy-900/10 text-navy-700 dark:bg-navy-100/10 dark:text-navy-200",
    amber: "bg-amber-500/10 text-amber-700 dark:text-amber-400",
    sky: "bg-sky-500/10 text-sky-700 dark:text-sky-400",
  }[accent]

  return (
    <Card className={cn("overflow-hidden", className)}>
      <CardContent className="space-y-3 p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <div className="text-2xl font-bold tracking-tight tabular-nums text-foreground">
              {value}
            </div>
          </div>
          <div className={cn("flex size-10 shrink-0 items-center justify-center rounded-xl", accentClasses)}>
            <Icon className="size-5" />
          </div>
        </div>
        {subtitle ? (
          <p className="text-xs text-muted-foreground">{subtitle}</p>
        ) : null}
        {children}
      </CardContent>
    </Card>
  )
}
