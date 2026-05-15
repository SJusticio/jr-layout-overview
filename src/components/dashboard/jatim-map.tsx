import { MapPin } from "lucide-react";

const loket = [
  { name: "Surabaya", x: 64, y: 58, perf: "high" },
  { name: "Sidoarjo", x: 60, y: 64, perf: "high" },
  { name: "Gresik", x: 58, y: 54, perf: "mid" },
  { name: "Malang", x: 56, y: 76, perf: "high" },
  { name: "Kediri", x: 42, y: 68, perf: "mid" },
  { name: "Madiun", x: 28, y: 62, perf: "low" },
  { name: "Jember", x: 76, y: 78, perf: "mid" },
  { name: "Banyuwangi", x: 90, y: 80, perf: "high" },
  { name: "Probolinggo", x: 72, y: 66, perf: "mid" },
  { name: "Bojonegoro", x: 36, y: 50, perf: "low" },
  { name: "Pamekasan", x: 80, y: 46, perf: "mid" },
  { name: "Tuban", x: 40, y: 42, perf: "mid" },
];

const perfColor: Record<string, string> = {
  high: "var(--color-success)",
  mid: "var(--color-warning)",
  low: "var(--color-destructive)",
};

export function JatimMap() {
  return (
    <div className="rounded-xl border bg-card p-5 shadow-[var(--shadow-card)]">
      <div className="mb-4 flex items-start justify-between">
        <div>
          <h3 className="font-display text-base font-semibold text-foreground">Peta Wilayah Jawa Timur</h3>
          <p className="text-xs text-muted-foreground">Performa loket berdasarkan capaian pendapatan</p>
        </div>
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          {[
            { label: "Tinggi", c: "var(--color-success)" },
            { label: "Sedang", c: "var(--color-warning)" },
            { label: "Rendah", c: "var(--color-destructive)" },
          ].map((l) => (
            <span key={l.label} className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full" style={{ background: l.c }} />
              {l.label}
            </span>
          ))}
        </div>
      </div>

      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg border bg-gradient-to-br from-muted/40 to-muted/10">
        {/* Stylized Jawa Timur silhouette */}
        <svg viewBox="0 0 100 60" className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
          <defs>
            <linearGradient id="jatim" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="var(--color-primary)" stopOpacity="0.18" />
              <stop offset="100%" stopColor="var(--color-primary-glow)" stopOpacity="0.08" />
            </linearGradient>
          </defs>
          <path
            d="M8,32 Q14,24 22,26 Q30,20 38,24 Q46,18 56,22 Q64,18 72,26 Q80,22 88,28 Q94,32 92,40 Q88,46 80,46 Q72,52 64,48 Q56,54 48,50 Q40,56 32,52 Q24,56 16,50 Q8,46 8,32 Z"
            fill="url(#jatim)"
            stroke="var(--color-primary)"
            strokeOpacity="0.4"
            strokeWidth="0.4"
          />
          {/* Madura */}
          <path
            d="M70,18 Q78,14 86,16 Q90,18 88,22 Q82,24 74,22 Q70,22 70,18 Z"
            fill="url(#jatim)"
            stroke="var(--color-primary)"
            strokeOpacity="0.4"
            strokeWidth="0.4"
          />
        </svg>

        {/* Loket markers */}
        {loket.map((l) => (
          <div
            key={l.name}
            className="group absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${l.x}%`, top: `${l.y}%` }}
          >
            <span
              className="block h-3 w-3 rounded-full ring-4 ring-background/80 transition-transform group-hover:scale-125"
              style={{ background: perfColor[l.perf] }}
            />
            <span
              className="absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap rounded-md border bg-popover px-2 py-1 text-[11px] font-medium text-popover-foreground opacity-0 shadow-lg transition-opacity group-hover:opacity-100"
            >
              <MapPin className="mr-1 inline h-3 w-3" />
              {l.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
