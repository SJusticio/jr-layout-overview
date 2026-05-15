export type FunctionMode = "revenue" | "service" | "accident";
export type StatusLevel = "good" | "watch" | "risk" | "empty";

export interface OverviewKpi {
  id: "revenue" | "service" | "accident" | "attention";
  label: string;
  value: string;
  target: string;
  achievement: string;
  delta: number;
  deltaGood: boolean;
  helper: string;
  status: StatusLevel;
  href?: string;
}

export interface LoketPerformance {
  code: string;
  name: string;
  city: string;
  branch: string;
  address: string;
  x: number;
  y: number;
  revenue: number;
  revenueTarget: number;
  serviceCount: number;
  serviceTarget: number;
  accidentCount: number;
  mdCount: number;
  revenueStatus: StatusLevel;
  serviceStatus: StatusLevel;
  accidentStatus: StatusLevel;
  priority: number;
  recommendation: string;
}

export const functionModes: Array<{
  id: FunctionMode;
  label: string;
  detailPath: string;
  description: string;
}> = [
  {
    id: "revenue",
    label: "Pendapatan",
    detailPath: "/pendapatan",
    description: "Target vs realisasi SWDKLLJ",
  },
  {
    id: "service",
    label: "Pelayanan",
    detailPath: "/pelayanan",
    description: "Volume klaim dan santunan",
  },
  {
    id: "accident",
    label: "Kecelakaan",
    detailPath: "/kecelakaan",
    description: "Laka, MD, dan wilayah rawan",
  },
];

export const overviewKpis: OverviewKpi[] = [
  {
    id: "revenue",
    label: "Pendapatan",
    value: "Rp 211,4 M",
    target: "Target Rp 203,0 M",
    achievement: "104,1%",
    delta: 12.4,
    deltaGood: true,
    helper: "8 loket di atas target",
    status: "good",
    href: "/pendapatan",
  },
  {
    id: "service",
    label: "Pelayanan",
    value: "4.102",
    target: "Target 4.250 layanan",
    achievement: "96,5%",
    delta: 6.8,
    deltaGood: true,
    helper: "klaim dan santunan diproses",
    status: "watch",
    href: "/pelayanan",
  },
  {
    id: "accident",
    label: "Kecelakaan",
    value: "734",
    target: "Ambang 690 kasus",
    achievement: "106,4%",
    delta: -3.2,
    deltaGood: true,
    helper: "turun dari bulan lalu",
    status: "risk",
    href: "/kecelakaan",
  },
  {
    id: "attention",
    label: "Wilayah Perlu Perhatian",
    value: "5",
    target: "3 merah, 2 kuning",
    achievement: "Prioritas",
    delta: -1.0,
    deltaGood: true,
    helper: "butuh tindak lanjut minggu ini",
    status: "risk",
  },
];

export const monthlyTrendData = [
  { month: "Jan", revenue: 96, service: 91, accident: 112 },
  { month: "Feb", revenue: 101, service: 94, accident: 109 },
  { month: "Mar", revenue: 107, service: 98, accident: 105 },
  { month: "Apr", revenue: 103, service: 95, accident: 108 },
  { month: "Mei", revenue: 104, service: 97, accident: 106 },
];

export const targetRealizationData = [
  { name: "Pendapatan", target: 100, actual: 104.1, status: "good" as StatusLevel },
  { name: "Pelayanan", target: 100, actual: 96.5, status: "watch" as StatusLevel },
  { name: "Kecelakaan", target: 100, actual: 106.4, status: "risk" as StatusLevel },
];

export const loketPerformance: LoketPerformance[] = [
  {
    code: "SBY",
    name: "Surabaya",
    city: "Kota Surabaya",
    branch: "Cabang Surabaya",
    address: "Jl. Diponegoro, Surabaya",
    x: 64,
    y: 58,
    revenue: 28.4,
    revenueTarget: 26.0,
    serviceCount: 412,
    serviceTarget: 395,
    accidentCount: 42,
    mdCount: 8,
    revenueStatus: "good",
    serviceStatus: "good",
    accidentStatus: "watch",
    priority: 2,
    recommendation: "Jaga capaian, pantau klaim padat kota",
  },
  {
    code: "SDA",
    name: "Sidoarjo",
    city: "Kab. Sidoarjo",
    branch: "Cabang Surabaya",
    address: "Jl. Pahlawan, Sidoarjo",
    x: 60,
    y: 64,
    revenue: 16.2,
    revenueTarget: 15.4,
    serviceCount: 286,
    serviceTarget: 275,
    accidentCount: 39,
    mdCount: 6,
    revenueStatus: "good",
    serviceStatus: "good",
    accidentStatus: "watch",
    priority: 3,
    recommendation: "Perkuat koordinasi laka ruas industri",
  },
  {
    code: "GSK",
    name: "Gresik",
    city: "Kab. Gresik",
    branch: "Cabang Surabaya",
    address: "Jl. Veteran, Gresik",
    x: 58,
    y: 54,
    revenue: 12.7,
    revenueTarget: 13.8,
    serviceCount: 212,
    serviceTarget: 230,
    accidentCount: 31,
    mdCount: 4,
    revenueStatus: "watch",
    serviceStatus: "watch",
    accidentStatus: "good",
    priority: 4,
    recommendation: "Dorong intensifikasi perusahaan angkutan",
  },
  {
    code: "MLG",
    name: "Malang",
    city: "Kota dan Kab. Malang",
    branch: "Cabang Malang",
    address: "Jl. Bandung, Malang",
    x: 56,
    y: 76,
    revenue: 19.8,
    revenueTarget: 18.5,
    serviceCount: 318,
    serviceTarget: 305,
    accidentCount: 55,
    mdCount: 9,
    revenueStatus: "good",
    serviceStatus: "good",
    accidentStatus: "watch",
    priority: 2,
    recommendation: "Pantau titik wisata akhir pekan",
  },
  {
    code: "KDR",
    name: "Kediri",
    city: "Kota dan Kab. Kediri",
    branch: "Cabang Kediri",
    address: "Jl. Hasanudin, Kediri",
    x: 42,
    y: 68,
    revenue: 9.8,
    revenueTarget: 10.2,
    serviceCount: 174,
    serviceTarget: 190,
    accidentCount: 47,
    mdCount: 7,
    revenueStatus: "watch",
    serviceStatus: "watch",
    accidentStatus: "watch",
    priority: 5,
    recommendation: "Konsolidasikan kegiatan SIGAP dan layanan",
  },
  {
    code: "MDN",
    name: "Madiun",
    city: "Kota dan Kab. Madiun",
    branch: "Cabang Madiun",
    address: "Jl. Pahlawan, Madiun",
    x: 28,
    y: 62,
    revenue: 6.4,
    revenueTarget: 7.8,
    serviceCount: 102,
    serviceTarget: 145,
    accidentCount: 68,
    mdCount: 11,
    revenueStatus: "risk",
    serviceStatus: "risk",
    accidentStatus: "risk",
    priority: 9,
    recommendation: "Prioritaskan opgab dan jemput bola loket",
  },
  {
    code: "JBR",
    name: "Jember",
    city: "Kab. Jember",
    branch: "Cabang Jember",
    address: "Jl. Kalimantan, Jember",
    x: 76,
    y: 78,
    revenue: 8.9,
    revenueTarget: 9.4,
    serviceCount: 156,
    serviceTarget: 170,
    accidentCount: 63,
    mdCount: 12,
    revenueStatus: "watch",
    serviceStatus: "watch",
    accidentStatus: "risk",
    priority: 8,
    recommendation: "Tindak titik rawan jalur selatan",
  },
  {
    code: "BWI",
    name: "Banyuwangi",
    city: "Kab. Banyuwangi",
    branch: "Cabang Jember",
    address: "Jl. A. Yani, Banyuwangi",
    x: 90,
    y: 80,
    revenue: 11.6,
    revenueTarget: 10.8,
    serviceCount: 198,
    serviceTarget: 188,
    accidentCount: 28,
    mdCount: 3,
    revenueStatus: "good",
    serviceStatus: "good",
    accidentStatus: "good",
    priority: 1,
    recommendation: "Pertahankan performa dan dokumentasi kegiatan",
  },
  {
    code: "PBL",
    name: "Probolinggo",
    city: "Kota dan Kab. Probolinggo",
    branch: "Cabang Malang",
    address: "Jl. Panglima Sudirman, Probolinggo",
    x: 72,
    y: 66,
    revenue: 10.1,
    revenueTarget: 10.9,
    serviceCount: 143,
    serviceTarget: 165,
    accidentCount: 51,
    mdCount: 8,
    revenueStatus: "watch",
    serviceStatus: "watch",
    accidentStatus: "risk",
    priority: 7,
    recommendation: "Koordinasi laka jalur pantura",
  },
  {
    code: "BJN",
    name: "Bojonegoro",
    city: "Kab. Bojonegoro",
    branch: "Cabang Madiun",
    address: "Jl. Panglima Polim, Bojonegoro",
    x: 36,
    y: 50,
    revenue: 7.2,
    revenueTarget: 8.9,
    serviceCount: 118,
    serviceTarget: 160,
    accidentCount: 44,
    mdCount: 7,
    revenueStatus: "risk",
    serviceStatus: "risk",
    accidentStatus: "watch",
    priority: 8,
    recommendation: "Percepat kegiatan kepatuhan pembayaran",
  },
  {
    code: "PMK",
    name: "Pamekasan",
    city: "Kab. Pamekasan",
    branch: "Cabang Madura",
    address: "Jl. Jokotole, Pamekasan",
    x: 80,
    y: 46,
    revenue: 6.8,
    revenueTarget: 7.1,
    serviceCount: 96,
    serviceTarget: 110,
    accidentCount: 21,
    mdCount: 2,
    revenueStatus: "watch",
    serviceStatus: "watch",
    accidentStatus: "good",
    priority: 4,
    recommendation: "Perluas sosialisasi layanan di Madura",
  },
  {
    code: "TBN",
    name: "Tuban",
    city: "Kab. Tuban",
    branch: "Cabang Madiun",
    address: "Jl. Basuki Rahmat, Tuban",
    x: 40,
    y: 42,
    revenue: 8.3,
    revenueTarget: 8.1,
    serviceCount: 121,
    serviceTarget: 120,
    accidentCount: 37,
    mdCount: 5,
    revenueStatus: "good",
    serviceStatus: "good",
    accidentStatus: "watch",
    priority: 3,
    recommendation: "Pantau jalur logistik pantura",
  },
];

export const decisionAlerts = [
  {
    title: "Madiun menjadi prioritas gabungan",
    detail: "Pendapatan 82,1%, pelayanan 70,3%, dan risiko laka tinggi.",
    owner: "Kanwil + Cabang Madiun",
    tone: "risk" as StatusLevel,
  },
  {
    title: "Jember dan Probolinggo rawan laka",
    detail: "Dua wilayah masuk status merah untuk kecelakaan periode Mei.",
    owner: "Tim Kecelakaan",
    tone: "risk" as StatusLevel,
  },
  {
    title: "Gresik perlu dorongan pendapatan",
    detail: "Realisasi masih 92,0% dengan potensi perusahaan angkutan.",
    owner: "Tim Pendapatan",
    tone: "watch" as StatusLevel,
  },
];

export const syncStatus = {
  status: "Success",
  lastSync: "15 Mei 2026, 09:10 WIB",
  validRows: "2.864 baris valid",
  failedRows: "12 baris perlu koreksi",
  source: "Spreadsheet Pendapatan, Pelayanan, Kecelakaan",
};

export const activityUpdates = [
  {
    title: "Opgab kepatuhan pembayaran di Madiun",
    detail: "Tim loket menindak 3 titik pembayaran dengan realisasi rendah.",
    loket: "Madiun",
    time: "Hari ini 10:20",
    functionName: "Pendapatan",
    tone: "risk" as StatusLevel,
  },
  {
    title: "Sosialisasi keselamatan jalur selatan",
    detail: "Koordinasi dengan Polres Jember untuk titik rawan laka.",
    loket: "Jember",
    time: "Hari ini 09:45",
    functionName: "Kecelakaan",
    tone: "risk" as StatusLevel,
  },
  {
    title: "Pelayanan jemput bola klaim santunan",
    detail: "Kegiatan layanan masyarakat untuk wilayah Kediri Raya.",
    loket: "Kediri",
    time: "Kemarin 16:30",
    functionName: "Pelayanan",
    tone: "watch" as StatusLevel,
  },
  {
    title: "SIGAP perusahaan angkutan Gresik",
    detail: "Pendataan ulang dan edukasi pembayaran untuk 18 perusahaan.",
    loket: "Gresik",
    time: "Kemarin 14:15",
    functionName: "Pendapatan",
    tone: "watch" as StatusLevel,
  },
];

export function getRevenueAchievement(unit: LoketPerformance) {
  return (unit.revenue / unit.revenueTarget) * 100;
}

export function getServiceAchievement(unit: LoketPerformance) {
  return (unit.serviceCount / unit.serviceTarget) * 100;
}
