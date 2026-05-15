import { useMemo, useState } from "react";
import { ArrowUpRight, MapPin } from "lucide-react";

import {
  functionModes,
  getRevenueAchievement,
  getServiceAchievement,
  loketPerformance,
  type FunctionMode,
  type LoketPerformance,
  type StatusLevel,
} from "@/lib/overview-data";
import { cn } from "@/lib/utils";

const statusColor: Record<StatusLevel, string> = {
  good: "var(--color-success)",
  watch: "var(--color-warning)",
  risk: "var(--color-destructive)",
  empty: "var(--color-muted-foreground)",
};

const statusClass: Record<StatusLevel, string> = {
  good: "border-success/25 bg-success/10 text-success",
  watch: "border-warning/30 bg-warning/15 text-warning",
  risk: "border-destructive/25 bg-destructive/10 text-destructive",
  empty: "border-muted bg-muted text-muted-foreground",
};

const statusLabel: Record<StatusLevel, string> = {
  good: "Baik",
  watch: "Pantau",
  risk: "Prioritas",
  empty: "Belum ada data",
};

function getModeStatus(unit: LoketPerformance, mode: FunctionMode) {
  if (mode === "revenue") return unit.revenueStatus;
  if (mode === "service") return unit.serviceStatus;
  return unit.accidentStatus;
}

function getModeMetric(unit: LoketPerformance, mode: FunctionMode) {
  if (mode === "revenue") {
    return {
      value: `Rp ${unit.revenue.toFixed(1)} M`,
      detail: `${getRevenueAchievement(unit).toFixed(1)}% dari target Rp ${unit.revenueTarget.toFixed(1)} M`,
    };
  }

  if (mode === "service") {
    return {
      value: `${unit.serviceCount.toLocaleString("id-ID")} layanan`,
      detail: `${getServiceAchievement(unit).toFixed(1)}% dari target ${unit.serviceTarget.toLocaleString("id-ID")}`,
    };
  }

  return {
    value: `${unit.accidentCount.toLocaleString("id-ID")} laka`,
    detail: `${unit.mdCount.toLocaleString("id-ID")} MD tercatat periode ini`,
  };
}

export function JatimMap() {
  const [mode, setMode] = useState<FunctionMode>("revenue");
  const [selectedCode, setSelectedCode] = useState("MDN");
  const activeMode = useMemo(() => functionModes.find((item) => item.id === mode) ?? functionModes[0], [mode]);
  const selectedUnit = useMemo(
    () => loketPerformance.find((unit) => unit.code === selectedCode) ?? loketPerformance[0],
    [selectedCode],
  );
  const highRiskTotal = loketPerformance.filter((unit) => getModeStatus(unit, mode) === "risk").length;
  const watchTotal = loketPerformance.filter((unit) => getModeStatus(unit, mode) === "watch").length;
  const selectedStatus = getModeStatus(selectedUnit, mode);
  const selectedMetric = getModeMetric(selectedUnit, mode);

  return (
    <div className="rounded-lg border bg-card p-4 shadow-[var(--shadow-card)]">
      <div className="mb-4 flex flex-col gap-3 xl:flex-row xl:items-start xl:justify-between">
        <div>
          <h3 className="font-display text-base font-semibold text-foreground">Peta Status Jawa Timur</h3>
          <p className="mt-1 text-xs text-muted-foreground">{activeMode.description}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {functionModes.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setMode(item.id)}
              className={cn(
                "rounded-md border px-3 py-1.5 text-xs font-semibold transition",
                mode === item.id
                  ? "border-primary bg-primary text-primary-foreground shadow-sm"
                  : "border-input bg-background text-muted-foreground hover:bg-accent hover:text-accent-foreground",
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <div className="relative isolate aspect-[16/9] min-h-[360px] overflow-hidden rounded-lg border bg-[linear-gradient(135deg,var(--map-water),var(--map-land))] shadow-inner">
          <div className="pointer-events-none absolute left-3 top-3 z-20 rounded-md border bg-background/90 px-3 py-2 text-xs text-muted-foreground shadow-sm backdrop-blur">
            <span className="font-semibold text-foreground">{activeMode.label}</span>
            <span className="ml-2">klik marker untuk detail loket</span>
          </div>

          <svg viewBox="0 0 100 60" className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
            <defs>
              <linearGradient id="jatim-command" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="var(--color-primary)" stopOpacity="0.18" />
                <stop offset="100%" stopColor="var(--color-chart-2)" stopOpacity="0.14" />
              </linearGradient>
              <pattern id="grid-command" width="8" height="8" patternUnits="userSpaceOnUse">
                <path d="M 8 0 L 0 0 0 8" fill="none" stroke="var(--color-border)" strokeWidth="0.15" opacity="0.7" />
              </pattern>
            </defs>
            <rect width="100" height="60" fill="url(#grid-command)" />
            <path
              d="M8,32 Q14,24 22,26 Q30,20 38,24 Q46,18 56,22 Q64,18 72,26 Q80,22 88,28 Q94,32 92,40 Q88,46 80,46 Q72,52 64,48 Q56,54 48,50 Q40,56 32,52 Q24,56 16,50 Q8,46 8,32 Z"
              fill="url(#jatim-command)"
              stroke="var(--color-primary)"
              strokeOpacity="0.45"
              strokeWidth="0.45"
            />
            <path
              d="M70,18 Q78,14 86,16 Q90,18 88,22 Q82,24 74,22 Q70,22 70,18 Z"
              fill="url(#jatim-command)"
              stroke="var(--color-primary)"
              strokeOpacity="0.45"
              strokeWidth="0.45"
            />
          </svg>

          {loketPerformance.map((unit) => {
            const status = getModeStatus(unit, mode);
            const selected = unit.code === selectedUnit.code;

            return (
              <div
                key={unit.code}
                className="group absolute z-10 -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${unit.x}%`, top: `${unit.y}%` }}
              >
                <button
                  type="button"
                  onClick={() => setSelectedCode(unit.code)}
                  onMouseEnter={() => setSelectedCode(unit.code)}
                  className={cn(
                    "flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-card shadow-lg transition group-hover:scale-110",
                    selected && "scale-125 ring-4 ring-primary/20",
                  )}
                  style={{ color: statusColor[status] }}
                  aria-label={`${unit.name} ${activeMode.label}`}
                >
                  <span className="absolute h-7 w-7 rounded-full opacity-25 ring-4 ring-current" />
                  <MapPin className="h-3.5 w-3.5 fill-current" />
                </button>
                {selected ? (
                  <span className="pointer-events-none absolute left-1/2 top-full mt-2 hidden -translate-x-1/2 whitespace-nowrap rounded-md border bg-background/95 px-2 py-1 text-[11px] font-semibold text-foreground shadow-sm md:block">
                    {unit.name}
                  </span>
                ) : null}
              </div>
            );
          })}
        </div>

        <aside className="grid gap-3 rounded-lg border bg-muted/25 p-3 md:grid-cols-[12rem_minmax(0,1fr)_14rem]">
          <div className="rounded-lg border bg-card p-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Mode aktif</p>
            <p className="mt-1 text-lg font-semibold text-foreground">{activeMode.label}</p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{activeMode.description}</p>
          </div>

          <div className="rounded-lg border bg-card p-3">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-foreground">{selectedUnit.name}</p>
                <p className="mt-0.5 truncate text-xs text-muted-foreground">{selectedUnit.address}</p>
              </div>
              <span className={cn("shrink-0 rounded-md border px-2 py-0.5 text-[11px] font-semibold", statusClass[selectedStatus])}>
                {statusLabel[selectedStatus]}
              </span>
            </div>
            <div className="mt-3 rounded-md bg-muted/50 p-2">
              <p className="text-[11px] font-medium text-muted-foreground">{activeMode.label}</p>
              <p className="mt-0.5 text-base font-semibold text-foreground">{selectedMetric.value}</p>
              <p className="mt-1 text-xs text-muted-foreground">{selectedMetric.detail}</p>
            </div>
            <a
              href={`${activeMode.detailPath}?loket=${selectedUnit.code}`}
              className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground transition hover:bg-primary/90"
            >
              Lihat Detail
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-1">
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-md border bg-card p-3">
                <p className="text-[11px] text-muted-foreground">Merah</p>
                <p className="mt-1 text-xl font-semibold text-destructive">{highRiskTotal}</p>
              </div>
              <div className="rounded-md border bg-card p-3">
                <p className="text-[11px] text-muted-foreground">Kuning</p>
                <p className="mt-1 text-xl font-semibold text-warning">{watchTotal}</p>
              </div>
            </div>
            <div className="space-y-2 rounded-lg border bg-card p-3 text-xs text-muted-foreground">
              {[
                { label: "Baik", status: "good" as StatusLevel },
                { label: "Pantau", status: "watch" as StatusLevel },
                { label: "Prioritas", status: "risk" as StatusLevel },
                { label: "Belum ada data", status: "empty" as StatusLevel },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: statusColor[item.status] }} />
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
