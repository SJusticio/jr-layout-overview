import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const revenueData = [
  { month: "Jan", target: 142, realisasi: 138 },
  { month: "Feb", target: 148, realisasi: 151 },
  { month: "Mar", target: 155, realisasi: 162 },
  { month: "Apr", target: 160, realisasi: 156 },
  { month: "Mei", target: 165, realisasi: 171 },
  { month: "Jun", target: 170, realisasi: 178 },
  { month: "Jul", target: 175, realisasi: 182 },
  { month: "Ags", target: 180, realisasi: 188 },
  { month: "Sep", target: 185, realisasi: 191 },
  { month: "Okt", target: 190, realisasi: 196 },
  { month: "Nov", target: 195, realisasi: 203 },
  { month: "Des", target: 200, realisasi: 211 },
];

const serviceData = [
  { kategori: "Diajukan", jumlah: 1284 },
  { kategori: "Diproses", jumlah: 642 },
  { kategori: "Disetujui", jumlah: 1108 },
  { kategori: "Dibayar", jumlah: 982 },
  { kategori: "Ditolak", jumlah: 86 },
];

const accidentData = [
  { name: "Sepeda Motor", value: 4280, color: "var(--color-chart-1)" },
  { name: "Mobil Pribadi", value: 1620, color: "var(--color-chart-2)" },
  { name: "Angkutan Umum", value: 740, color: "var(--color-chart-3)" },
  { name: "Truk", value: 510, color: "var(--color-chart-4)" },
  { name: "Lainnya", value: 220, color: "var(--color-chart-5)" },
];

function ChartCard({
  title,
  subtitle,
  children,
  action,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  action?: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border bg-card p-5 shadow-[var(--shadow-card)]">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-base font-semibold text-foreground">{title}</h3>
          {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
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

export function RevenueChart() {
  return (
    <ChartCard
      title="Pendapatan vs Target"
      subtitle="Realisasi bulanan tahun berjalan (Rp Miliar)"
      action={
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[var(--color-chart-1)]" /> Target
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[var(--color-chart-3)]" /> Realisasi
          </span>
        </div>
      }
    >
      <ResponsiveContainer width="100%" height={260}>
        <AreaChart data={revenueData} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
          <defs>
            <linearGradient id="gTarget" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--color-chart-1)" stopOpacity={0.35} />
              <stop offset="100%" stopColor="var(--color-chart-1)" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="gReal" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--color-chart-3)" stopOpacity={0.45} />
              <stop offset="100%" stopColor="var(--color-chart-3)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
          <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fill: "var(--color-muted-foreground)", fontSize: 11 }} />
          <YAxis tickLine={false} axisLine={false} tick={{ fill: "var(--color-muted-foreground)", fontSize: 11 }} />
          <Tooltip contentStyle={tooltipStyle} />
          <Area type="monotone" dataKey="target" stroke="var(--color-chart-1)" fill="url(#gTarget)" strokeWidth={2} />
          <Area type="monotone" dataKey="realisasi" stroke="var(--color-chart-3)" fill="url(#gReal)" strokeWidth={2} />
        </AreaChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

export function ServiceChart() {
  return (
    <ChartCard title="Status Pelayanan Santunan" subtitle="Total pengajuan periode berjalan">
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={serviceData} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
          <XAxis dataKey="kategori" tickLine={false} axisLine={false} tick={{ fill: "var(--color-muted-foreground)", fontSize: 11 }} />
          <YAxis tickLine={false} axisLine={false} tick={{ fill: "var(--color-muted-foreground)", fontSize: 11 }} />
          <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "var(--color-muted)", opacity: 0.4 }} />
          <Bar dataKey="jumlah" fill="var(--color-chart-3)" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

export function AccidentChart() {
  const total = accidentData.reduce((s, d) => s + d.value, 0);
  return (
    <ChartCard title="Kecelakaan per Jenis Kendaraan" subtitle={`Total ${total.toLocaleString("id-ID")} kasus`}>
      <div className="flex items-center gap-4">
        <ResponsiveContainer width="55%" height={220}>
          <PieChart>
            <Pie data={accidentData} dataKey="value" innerRadius={50} outerRadius={85} paddingAngle={2}>
              {accidentData.map((d) => (
                <Cell key={d.name} fill={d.color} stroke="var(--color-card)" strokeWidth={2} />
              ))}
            </Pie>
            <Tooltip contentStyle={tooltipStyle} />
          </PieChart>
        </ResponsiveContainer>
        <ul className="flex-1 space-y-2 text-sm">
          {accidentData.map((d) => {
            const pct = ((d.value / total) * 100).toFixed(1);
            return (
              <li key={d.name} className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-2 text-foreground">
                  <span className="h-2.5 w-2.5 rounded-sm" style={{ background: d.color }} />
                  {d.name}
                </span>
                <span className="font-medium text-muted-foreground">{pct}%</span>
              </li>
            );
          })}
        </ul>
      </div>
    </ChartCard>
  );
}
