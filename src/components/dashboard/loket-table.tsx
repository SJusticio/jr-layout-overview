import { Badge } from "@/components/ui/badge";

const loket = [
  { name: "Surabaya", region: "Kota Surabaya", revenue: 28.4, target: 26.0, claims: 412, growth: 9.2 },
  { name: "Malang", region: "Kota & Kab. Malang", revenue: 19.8, target: 18.5, claims: 318, growth: 7.0 },
  { name: "Sidoarjo", region: "Kab. Sidoarjo", revenue: 16.2, target: 15.4, claims: 286, growth: 5.1 },
  { name: "Banyuwangi", region: "Kab. Banyuwangi", revenue: 11.6, target: 10.8, claims: 198, growth: 7.4 },
  { name: "Kediri", region: "Kota & Kab. Kediri", revenue: 9.8, target: 10.2, claims: 174, growth: -3.9 },
  { name: "Jember", region: "Kab. Jember", revenue: 8.9, target: 9.4, claims: 156, growth: -5.3 },
  { name: "Madiun", region: "Kota & Kab. Madiun", revenue: 6.4, target: 7.8, claims: 102, growth: -17.9 },
];

export function LoketTable() {
  return (
    <div className="overflow-hidden rounded-xl border bg-card shadow-[var(--shadow-card)]">
      <div className="flex items-center justify-between border-b p-5">
        <div>
          <h3 className="font-display text-base font-semibold text-foreground">Performa Loket</h3>
          <p className="text-xs text-muted-foreground">Top loket berdasarkan capaian pendapatan</p>
        </div>
        <Badge variant="secondary" className="text-xs">Periode: Bulan Berjalan</Badge>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-muted/40 text-xs uppercase tracking-wider text-muted-foreground">
            <tr>
              <th className="px-5 py-3 text-left font-medium">Loket</th>
              <th className="px-5 py-3 text-right font-medium">Pendapatan</th>
              <th className="px-5 py-3 text-right font-medium">Target</th>
              <th className="px-5 py-3 text-right font-medium">Capaian</th>
              <th className="px-5 py-3 text-right font-medium">Klaim</th>
              <th className="px-5 py-3 text-right font-medium">Growth</th>
            </tr>
          </thead>
          <tbody>
            {loket.map((l) => {
              const pct = (l.revenue / l.target) * 100;
              const onTrack = pct >= 100;
              return (
                <tr key={l.name} className="border-t transition-colors hover:bg-muted/30">
                  <td className="px-5 py-3">
                    <div className="font-medium text-foreground">{l.name}</div>
                    <div className="text-xs text-muted-foreground">{l.region}</div>
                  </td>
                  <td className="px-5 py-3 text-right font-medium text-foreground">Rp {l.revenue.toFixed(1)} M</td>
                  <td className="px-5 py-3 text-right text-muted-foreground">Rp {l.target.toFixed(1)} M</td>
                  <td className="px-5 py-3 text-right">
                    <div className="ml-auto flex w-32 items-center gap-2">
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${Math.min(pct, 100)}%`,
                            background: onTrack ? "var(--color-success)" : "var(--color-warning)",
                          }}
                        />
                      </div>
                      <span className="w-12 text-right text-xs font-semibold tabular-nums text-foreground">
                        {pct.toFixed(0)}%
                      </span>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-right tabular-nums text-foreground">{l.claims}</td>
                  <td className="px-5 py-3 text-right">
                    <span
                      className={`text-xs font-semibold ${l.growth >= 0 ? "text-success" : "text-destructive"}`}
                    >
                      {l.growth >= 0 ? "+" : ""}
                      {l.growth.toFixed(1)}%
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
