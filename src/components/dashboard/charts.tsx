import type { ReactNode } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { monthlyTrendData, targetRealizationData, type StatusLevel } from "@/lib/overview-data";

function ChartCard({
  title,
  subtitle,
  children,
  action,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="rounded-lg border bg-card p-4 shadow-[var(--shadow-card)]">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-base font-semibold text-foreground">{title}</h3>
          {subtitle ? <p className="mt-1 text-xs text-muted-foreground">{subtitle}</p> : null}
        </div>
        {action}
      </div>
      {children}
    </div>
  );
}

const tooltipStyle = {
  backgroundColor: "var(--color-popover)",
  border: "1px solid var(--color-border)",
  borderRadius: 8,
  fontSize: 12,
  color: "var(--color-popover-foreground)",
};

const statusColor: Record<StatusLevel, string> = {
  good: "var(--color-success)",
  watch: "var(--color-warning)",
  risk: "var(--color-destructive)",
  empty: "var(--color-muted)",
};

const trendLegend = [
  { label: "Pendapatan", color: "var(--color-chart-1)" },
  { label: "Pelayanan", color: "var(--color-chart-2)" },
  { label: "Kecelakaan", color: "var(--color-chart-5)" },
];

export function CommandTrendChart() {
  return (
    <ChartCard
      title="Tren Kinerja Lintas Fungsi"
      subtitle="Indeks performa bulanan. Garis 100 menjadi ambang target."
      action={
        <div className="hidden items-center gap-3 text-xs text-muted-foreground md:flex">
          {trendLegend.map((item) => (
            <span key={item.label} className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full" style={{ background: item.color }} />
              {item.label}
            </span>
          ))}
        </div>
      }
    >
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={monthlyTrendData} margin={{ top: 10, right: 12, left: -16, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
          <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fill: "var(--color-muted-foreground)", fontSize: 11 }} />
          <YAxis domain={[80, 120]} tickLine={false} axisLine={false} tick={{ fill: "var(--color-muted-foreground)", fontSize: 11 }} />
          <Tooltip contentStyle={tooltipStyle} />
          <ReferenceLine y={100} stroke="var(--color-border)" strokeDasharray="4 4" />
          <Line type="monotone" dataKey="revenue" name="Pendapatan" stroke="var(--color-chart-1)" strokeWidth={2.5} dot={{ r: 3 }} activeDot={{ r: 5 }} />
          <Line type="monotone" dataKey="service" name="Pelayanan" stroke="var(--color-chart-2)" strokeWidth={2.5} dot={{ r: 3 }} activeDot={{ r: 5 }} />
          <Line type="monotone" dataKey="accident" name="Kecelakaan" stroke="var(--color-chart-5)" strokeWidth={2.5} dot={{ r: 3 }} activeDot={{ r: 5 }} />
        </LineChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

export function TargetRealizationChart() {
  return (
    <ChartCard title="Target vs Realisasi" subtitle="Persentase capaian per fungsi utama">
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={targetRealizationData} layout="vertical" margin={{ top: 10, right: 12, left: 8, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" horizontal={false} />
          <XAxis type="number" domain={[0, 120]} tickLine={false} axisLine={false} tick={{ fill: "var(--color-muted-foreground)", fontSize: 11 }} />
          <YAxis
            dataKey="name"
            type="category"
            width={82}
            tickLine={false}
            axisLine={false}
            tick={{ fill: "var(--color-muted-foreground)", fontSize: 11 }}
          />
          <Tooltip contentStyle={tooltipStyle} formatter={(value) => [`${value}%`, "Capaian"]} />
          <ReferenceLine x={100} stroke="var(--color-border)" strokeDasharray="4 4" />
          <Bar dataKey="actual" name="Capaian" radius={[0, 6, 6, 0]} barSize={22}>
            {targetRealizationData.map((item) => (
              <Cell key={item.name} fill={statusColor[item.status]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
