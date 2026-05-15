import { createFileRoute } from "@tanstack/react-router";
import { CarFront, HeartHandshake, TrendingUp, Wallet, Users, Calendar } from "lucide-react";

import { KpiCard } from "@/components/dashboard/kpi-card";
import { AccidentChart, RevenueChart, ServiceChart } from "@/components/dashboard/charts";
import { JatimMap } from "@/components/dashboard/jatim-map";
import { LoketTable } from "@/components/dashboard/loket-table";
import { ActivityFeed } from "@/components/dashboard/activity-feed";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  component: OverviewDashboard,
});

function OverviewDashboard() {
  const today = new Date().toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="mx-auto max-w-[1600px] space-y-6 p-4 md:p-6 lg:p-8">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-2xl border bg-[var(--gradient-primary)] p-6 text-primary-foreground shadow-[var(--shadow-elegant)] md:p-8">
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-24 right-32 h-56 w-56 rounded-full bg-white/5 blur-3xl" />
        <div className="relative flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-primary-foreground/70">
              Overview Dashboard · Kanwil Jawa Timur
            </p>
            <h1 className="mt-2 font-display text-2xl font-semibold leading-tight md:text-3xl">
              Selamat datang kembali, Admin Kanwil
            </h1>
            <p className="mt-1.5 text-sm text-primary-foreground/80">
              Ringkasan performa wilayah Jasa Raharja Jawa Timur · {today}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="secondary" size="sm" className="gap-2">
              <Calendar className="h-4 w-4" /> Periode: Bulan ini
            </Button>
            <Button size="sm" className="gap-2 bg-white text-primary hover:bg-white/90">
              <TrendingUp className="h-4 w-4" /> Ekspor Laporan
            </Button>
          </div>
        </div>
      </section>

      {/* KPI Grid */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          label="Pendapatan"
          value="Rp 211.4 M"
          delta={12.4}
          helper="vs bulan lalu"
          icon={Wallet}
          accent="primary"
        />
        <KpiCard
          label="Pelayanan Santunan"
          value="4.102"
          delta={6.8}
          helper="pengajuan diproses"
          icon={HeartHandshake}
          accent="success"
        />
        <KpiCard
          label="Kasus Kecelakaan"
          value="7.370"
          delta={-3.2}
          helper="kasus terdata"
          icon={CarFront}
          accent="destructive"
        />
        <KpiCard
          label="Kegiatan Loket"
          value="284"
          delta={18.6}
          helper="dilaksanakan bulan ini"
          icon={Users}
          accent="warning"
        />
      </section>

      {/* Charts row */}
      <section className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RevenueChart />
        </div>
        <AccidentChart />
      </section>

      {/* Map + service */}
      <section className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <JatimMap />
        </div>
        <ServiceChart />
      </section>

      {/* Table + Activity */}
      <section className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <LoketTable />
        </div>
        <ActivityFeed />
      </section>

      <footer className="pt-2 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} SAKTI JR-JATIM · Jasa Raharja Kantor Wilayah Jawa Timur
      </footer>
    </div>
  );
}
