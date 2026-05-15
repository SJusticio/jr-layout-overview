import type { LucideIcon } from "lucide-react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { StatusLevel } from "@/lib/overview-data";

interface KpiCardProps {
  label: string;
  value: string;
  target: string;
  achievement: string;
  delta: number;
  deltaGood: boolean;
  helper: string;
  icon: LucideIcon;
  status: StatusLevel;
  href?: string;
}

const statusMap: Record<StatusLevel, string> = {
  good: "border-success/25 bg-success/10 text-success",
  watch: "border-warning/30 bg-warning/15 text-warning",
  risk: "border-destructive/25 bg-destructive/10 text-destructive",
  empty: "border-muted bg-muted text-muted-foreground",
};

const statusLabel: Record<StatusLevel, string> = {
  good: "Aman",
  watch: "Pantau",
  risk: "Prioritas",
  empty: "Kosong",
};

export function KpiCard({
  label,
  value,
  target,
  achievement,
  delta,
  deltaGood,
  helper,
  icon: Icon,
  status,
  href,
}: KpiCardProps) {
  const trendClass = deltaGood ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive";
  const trendIcon = delta >= 0 ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />;
  const content = (
    <>
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{label}</p>
          <p className="font-display text-2xl font-semibold text-foreground">{value}</p>
          <p className="text-xs text-muted-foreground">{target}</p>
        </div>
        <div className={cn("flex h-10 w-10 items-center justify-center rounded-md border", statusMap[status])}>
          <Icon className="h-5 w-5" />
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-medium text-muted-foreground">Capaian</p>
          <p className="text-sm font-semibold text-foreground">{achievement}</p>
        </div>
        <span className={cn("inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-semibold", trendClass)}>
          {trendIcon}
          {Math.abs(delta).toFixed(1)}%
        </span>
      </div>

      <div className="mt-3 flex items-center justify-between gap-3 border-t pt-3">
        <span className="min-w-0 truncate text-xs text-muted-foreground">{helper}</span>
        <span className={cn("shrink-0 rounded-md border px-2 py-0.5 text-[11px] font-semibold", statusMap[status])}>
          {statusLabel[status]}
        </span>
      </div>
    </>
  );
  const className =
    "group relative block overflow-hidden rounded-lg border bg-card p-4 shadow-[var(--shadow-card)] transition hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-[var(--shadow-elegant)]";

  if (href) {
    return (
      <a href={href} className={className}>
        {content}
      </a>
    );
  }

  return (
    <div className={className}>
      {content}
    </div>
  );
}
