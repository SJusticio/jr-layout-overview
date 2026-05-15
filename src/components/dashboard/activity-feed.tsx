import { Activity, AlertTriangle, CheckCircle2, Clock3 } from "lucide-react";

import { activityUpdates, type StatusLevel } from "@/lib/overview-data";
import { cn } from "@/lib/utils";

const toneClass: Record<StatusLevel, string> = {
  good: "border-success/25 bg-success/10 text-success",
  watch: "border-warning/30 bg-warning/15 text-warning",
  risk: "border-destructive/25 bg-destructive/10 text-destructive",
  empty: "border-muted bg-muted text-muted-foreground",
};

const toneIcon = {
  good: CheckCircle2,
  watch: Clock3,
  risk: AlertTriangle,
  empty: Activity,
};

export function ActivityFeed() {
  return (
    <div className="rounded-lg border bg-card p-4 shadow-[var(--shadow-card)]">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-base font-semibold text-foreground">Tindak Lanjut Kegiatan</h3>
          <p className="mt-1 text-xs text-muted-foreground">Aktivitas loket yang berkaitan dengan fungsi utama.</p>
        </div>
        <a href="/kegiatan" className="text-xs font-semibold text-primary hover:underline">
          Semua kegiatan
        </a>
      </div>

      <ul className="space-y-3">
        {activityUpdates.map((item) => {
          const Icon = toneIcon[item.tone];

          return (
            <li key={`${item.title}-${item.time}`} className="rounded-lg border bg-background p-3">
              <div className="flex items-start gap-3">
                <div className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-md border", toneClass[item.tone])}>
                  <Icon className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={cn("rounded-md border px-2 py-0.5 text-[11px] font-semibold", toneClass[item.tone])}>
                      {item.functionName}
                    </span>
                    <span className="text-[11px] text-muted-foreground">{item.time}</span>
                  </div>
                  <p className="mt-2 text-sm font-semibold leading-tight text-foreground">{item.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{item.detail}</p>
                  <p className="mt-2 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{item.loket}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
