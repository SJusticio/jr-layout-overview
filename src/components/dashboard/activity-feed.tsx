import { Activity, AlertTriangle, FileCheck2, Wallet } from "lucide-react";

const items = [
  {
    icon: Wallet,
    title: "Setoran harian Loket Surabaya",
    desc: "Rp 1.24 M masuk ke kas wilayah",
    time: "5 menit lalu",
    tone: "primary",
  },
  {
    icon: FileCheck2,
    title: "85 santunan disetujui",
    desc: "Pengajuan dari Loket Malang & Sidoarjo",
    time: "32 menit lalu",
    tone: "success",
  },
  {
    icon: AlertTriangle,
    title: "Kecelakaan beruntun di Tol Pandaan",
    desc: "12 korban terdata, koordinasi dengan Polres",
    time: "1 jam lalu",
    tone: "destructive",
  },
  {
    icon: Activity,
    title: "Kegiatan sosialisasi SWDKLLJ",
    desc: "Loket Banyuwangi melaksanakan edukasi di terminal",
    time: "3 jam lalu",
    tone: "warning",
  },
];

const toneMap: Record<string, string> = {
  primary: "bg-primary/10 text-primary",
  success: "bg-success/10 text-success",
  warning: "bg-warning/15 text-warning",
  destructive: "bg-destructive/10 text-destructive",
};

export function ActivityFeed() {
  return (
    <div className="rounded-xl border bg-card p-5 shadow-[var(--shadow-card)]">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="font-display text-base font-semibold text-foreground">Aktivitas Terkini</h3>
          <p className="text-xs text-muted-foreground">Update real-time dari seluruh loket</p>
        </div>
        <button className="text-xs font-medium text-primary hover:underline">Lihat semua</button>
      </div>
      <ul className="space-y-4">
        {items.map((it) => (
          <li key={it.title} className="flex items-start gap-3">
            <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${toneMap[it.tone]}`}>
              <it.icon className="h-4 w-4" />
            </div>
            <div className="flex-1 space-y-0.5">
              <p className="text-sm font-medium leading-tight text-foreground">{it.title}</p>
              <p className="text-xs text-muted-foreground">{it.desc}</p>
              <p className="text-[11px] text-muted-foreground/70">{it.time}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
