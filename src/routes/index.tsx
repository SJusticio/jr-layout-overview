import { createFileRoute } from "@tanstack/react-router";
import {
  AlertTriangle,
  Calendar,
  CarFront,
  CheckCircle2,
  DatabaseZap,
  Filter,
  HeartHandshake,
  MapPinned,
  ShieldCheck,
  Wallet,
} from "lucide-react";

import { ActivityFeed } from "@/components/dashboard/activity-feed";
import { CommandTrendChart, TargetRealizationChart } from "@/components/dashboard/charts";
import { JatimMap } from "@/components/dashboard/jatim-map";
import { KpiCard } from "@/components/dashboard/kpi-card";
import { LoketTable } from "@/components/dashboard/loket-table";
import { Button } from "@/components/ui/button";
import { decisionAlerts, overviewKpis, syncStatus, type StatusLevel } from "@/lib/overview-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  component: OverviewDashboard,
});

const kpiIcon = {
  revenue: Wallet,
  service: HeartHandshake,
  accident: CarFront,
  attention: AlertTriangle,
};

const alertClass: Record<StatusLevel, string> = {
  good: "border-success/25 bg-success/10 text-success",
  watch: "border-warning/30 bg-warning/15 text-warning",
  risk: "border-destructive/25 bg-destructive/10 text-destructive",
  empty: "border-muted bg-muted text-muted-foreground",
};

function DecisionSummary() {
  return (
    <section className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_22rem]">
      <div className="rounded-lg border bg-card p-4 shadow-[var(--shadow-card)]">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-base font-semibold text-foreground">Ringkasan Keputusan</h2>
            <p className="mt-1 text-xs text-muted-foreground">Isu yang perlu dibawa ke koordinasi Kanwil minggu ini.</p>
          </div>
          <span className="rounded-md border bg-muted px-2.5 py-1 text-xs font-semibold text-muted-foreground">
            3 prioritas
          </span>
        </div>
        <div className="grid gap-3 lg:grid-cols-3">
          {decisionAlerts.map((alert) => (
            <article key={alert.title} className="rounded-lg border bg-background p-3">
              <div className="flex items-start gap-3">
                <span className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-md border", alertClass[alert.tone])}>
                  <AlertTriangle className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold leading-tight text-foreground">{alert.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{alert.detail}</p>
                  <p className="mt-3 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{alert.owner}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="rounded-lg border bg-card p-4 shadow-[var(--shadow-card)]">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="font-display text-base font-semibold text-foreground">Status Data</h2>
            <p className="mt-1 text-xs text-muted-foreground">{syncStatus.source}</p>
          </div>
          <span className="flex h-9 w-9 items-center justify-center rounded-md border border-success/25 bg-success/10 text-success">
            <CheckCircle2 className="h-4 w-4" />
          </span>
        </div>
        <dl className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-md border bg-background p-3">
            <dt className="text-[11px] text-muted-foreground">Status</dt>
            <dd className="mt-1 text-sm font-semibold text-success">{syncStatus.status}</dd>
          </div>
          <div className="rounded-md border bg-background p-3">
            <dt className="text-[11px] text-muted-foreground">Terakhir</dt>
            <dd className="mt-1 text-sm font-semibold text-foreground">{syncStatus.lastSync}</dd>
          </div>
          <div className="rounded-md border bg-background p-3">
            <dt className="text-[11px] text-muted-foreground">Valid</dt>
            <dd className="mt-1 text-sm font-semibold text-foreground">{syncStatus.validRows}</dd>
          </div>
          <div className="rounded-md border bg-background p-3">
            <dt className="text-[11px] text-muted-foreground">Koreksi</dt>
            <dd className="mt-1 text-sm font-semibold text-warning">{syncStatus.failedRows}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

function OverviewDashboard() {
  return (
    <div className="mx-auto max-w-[1600px] space-y-4 p-4 md:p-5 lg:p-6">
      <header className="rounded-lg border bg-card p-4 shadow-[var(--shadow-card)]">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex items-start gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-primary">SAKTI JR-JATIM</p>
              <h1 className="mt-1 font-display text-2xl font-semibold text-foreground">Executive Command Center</h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Monitoring cepat performa Pendapatan, Pelayanan, Kecelakaan, dan tindak lanjut loket Jawa Timur.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button variant="outline" size="sm" className="gap-2">
              <Calendar className="h-4 w-4" />
              Mei 2026
            </Button>
            <Button variant="outline" size="sm" className="gap-2">
              <MapPinned className="h-4 w-4" />
              Semua Cabang
            </Button>
            <Button variant="outline" size="sm" className="gap-2">
              <Filter className="h-4 w-4" />
              Semua Loket
            </Button>
            <Button size="sm" className="gap-2">
              <DatabaseZap className="h-4 w-4" />
              Sync Data
            </Button>
          </div>
        </div>
      </header>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {overviewKpis.map((kpi) => {
          const Icon = kpiIcon[kpi.id];
          return (
            <KpiCard
              key={kpi.id}
              label={kpi.label}
              value={kpi.value}
              target={kpi.target}
              achievement={kpi.achievement}
              delta={kpi.delta}
              deltaGood={kpi.deltaGood}
              helper={kpi.helper}
              icon={Icon}
              status={kpi.status}
              href={kpi.href}
            />
          );
        })}
      </section>

      <DecisionSummary />

      <section className="grid gap-4 xl:grid-cols-[minmax(0,1.35fr)_minmax(22rem,0.65fr)]">
        <CommandTrendChart />
        <TargetRealizationChart />
      </section>

      <section className="grid gap-4 xl:grid-cols-[minmax(0,1.35fr)_minmax(22rem,0.65fr)]">
        <JatimMap />
        <ActivityFeed />
      </section>

      <LoketTable />

      <footer className="pb-2 pt-1 text-center text-xs text-muted-foreground">
        SAKTI JR-JATIM - Jasa Raharja Kantor Wilayah Jawa Timur
      </footer>
    </div>
  );
}
