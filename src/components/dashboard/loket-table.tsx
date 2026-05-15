import { ArrowUpRight } from "lucide-react";

import {
  getRevenueAchievement,
  getServiceAchievement,
  loketPerformance,
  type StatusLevel,
} from "@/lib/overview-data";
import { cn } from "@/lib/utils";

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
  empty: "Kosong",
};

function StatusPill({ status }: { status: StatusLevel }) {
  return (
    <span className={cn("inline-flex rounded-md border px-2 py-0.5 text-[11px] font-semibold", statusClass[status])}>
      {statusLabel[status]}
    </span>
  );
}

function ProgressBar({ value, status }: { value: number; status: StatusLevel }) {
  const color = status === "good" ? "var(--color-success)" : status === "watch" ? "var(--color-warning)" : "var(--color-destructive)";

  return (
    <div className="flex min-w-[8rem] items-center gap-2">
      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
        <div className="h-full rounded-full" style={{ width: `${Math.min(value, 120)}%`, background: color }} />
      </div>
      <span className="w-12 text-right text-xs font-semibold tabular-nums text-foreground">{value.toFixed(0)}%</span>
    </div>
  );
}

export function LoketTable() {
  const priorityRows = [...loketPerformance].sort((a, b) => b.priority - a.priority).slice(0, 8);

  return (
    <div className="overflow-hidden rounded-lg border bg-card shadow-[var(--shadow-card)]">
      <div className="flex flex-col gap-2 border-b p-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h3 className="font-display text-base font-semibold text-foreground">Prioritas Loket dan Wilayah</h3>
          <p className="mt-1 text-xs text-muted-foreground">Urutan berdasarkan gabungan status pendapatan, pelayanan, dan risiko laka.</p>
        </div>
        <a href="/pendapatan" className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline">
          Buka detail fungsi
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[980px] text-sm">
          <thead className="bg-muted/45 text-xs uppercase tracking-wide text-muted-foreground">
            <tr>
              <th className="px-4 py-3 text-left font-semibold">Loket</th>
              <th className="px-4 py-3 text-left font-semibold">Cabang</th>
              <th className="px-4 py-3 text-left font-semibold">Pendapatan</th>
              <th className="px-4 py-3 text-left font-semibold">Pelayanan</th>
              <th className="px-4 py-3 text-left font-semibold">Risiko Laka</th>
              <th className="px-4 py-3 text-left font-semibold">Rekomendasi</th>
            </tr>
          </thead>
          <tbody>
            {priorityRows.map((unit) => {
              const revenuePct = getRevenueAchievement(unit);
              const servicePct = getServiceAchievement(unit);

              return (
                <tr key={unit.code} className="border-t transition hover:bg-muted/30">
                  <td className="px-4 py-3">
                    <div className="font-semibold text-foreground">{unit.name}</div>
                    <div className="mt-0.5 text-xs text-muted-foreground">{unit.city}</div>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{unit.branch}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <ProgressBar value={revenuePct} status={unit.revenueStatus} />
                      <StatusPill status={unit.revenueStatus} />
                    </div>
                    <div className="mt-1 text-xs text-muted-foreground">
                      Rp {unit.revenue.toFixed(1)} M dari Rp {unit.revenueTarget.toFixed(1)} M
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <ProgressBar value={servicePct} status={unit.serviceStatus} />
                      <StatusPill status={unit.serviceStatus} />
                    </div>
                    <div className="mt-1 text-xs text-muted-foreground">
                      {unit.serviceCount.toLocaleString("id-ID")} dari {unit.serviceTarget.toLocaleString("id-ID")} layanan
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <StatusPill status={unit.accidentStatus} />
                      <span className="font-semibold tabular-nums text-foreground">{unit.accidentCount}</span>
                      <span className="text-xs text-muted-foreground">laka, {unit.mdCount} MD</span>
                    </div>
                  </td>
                  <td className="max-w-[17rem] px-4 py-3 text-sm text-foreground">{unit.recommendation}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
