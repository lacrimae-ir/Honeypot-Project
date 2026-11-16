import {
  KpiMetric,
  ContinentAttack,
  AttackEvent,
  ServiceShare,
  DailyTrendPoint,
  TargetedPort,
  HoneypotServiceRow,
} from "../types/honeypot";

export const KPI_METRICS: KpiMetric[] = [
  {
    id: "total_attacks",
    label: "Total Attacks (24h)",
    value: "284,732",
    changePercent: 37,
    changeDirection: "up",
    comparisonText: "vs. previous 24h",
    isPositiveBad: true,
  },
  {
    id: "unique_ips",
    label: "Unique IPs",
    value: "52,418",
    changePercent: 29,
    changeDirection: "up",
    comparisonText: "vs. previous 24h",
    isPositiveBad: true,
  },
  {
    id: "countries",
    label: "Countries",
    value: "142",
    changePercent: 18,
    changeDirection: "up",
    comparisonText: "vs. previous 24h",
    isPositiveBad: false,
  },
];

export const CONTINENT_ATTACKS: ContinentAttack[] = [
  {
    id: "na",
    name: "North America",
    count: 42389,
    percentage: 14.9,
    x: 21,
    y: 32,
    radius: 18,
  },
  {
    id: "sa",
    name: "South America",
    count: 18476,
    percentage: 6.5,
    x: 32,
    y: 68,
    radius: 13,
  },
  {
    id: "eu",
    name: "Europe",
    count: 71602,
    percentage: 25.1,
    x: 50,
    y: 28,
    radius: 24,
  },
  {
    id: "af",
    name: "Africa",
    count: 9276,
    percentage: 3.3,
    x: 52,
    y: 56,
    radius: 11,
  },
  {
    id: "as",
    name: "Asia",
    count: 118243,
    percentage: 41.5,
    x: 74,
    y: 35,
    radius: 32,
  },
  {
    id: "oc",
    name: "Oceania",
    count: 6746,
    percentage: 2.4,
    x: 84,
    y: 72,
    radius: 10,
  },
];

export const INITIAL_ATTACK_EVENTS: AttackEvent[] = [
  {
    id: "ev-1",
    attackType: "Brute Force Login",
    sourceIp: "185.220.101.23",
    targetService: "SSH",
    port: 22,
    country: "Russia",
    time: "05:11",
    volume: 3211,
  },
  {
    id: "ev-2",
    attackType: "SQL Injection",
    sourceIp: "194.32.87.66",
    targetService: "Web",
    port: 80,
    country: "United States",
    time: "05:10",
    volume: 1287,
  },
  {
    id: "ev-3",
    attackType: "RDP Scan",
    sourceIp: "103.45.67.12",
    targetService: "RDP",
    port: 3389,
    country: "Indonesia",
    time: "05:08",
    volume: 925,
  },
  {
    id: "ev-4",
    attackType: "File Upload Attempt",
    sourceIp: "78.21.35.54",
    targetService: "FTP",
    port: 21,
    country: "Germany",
    time: "05:06",
    volume: 742,
  },
  {
    id: "ev-5",
    attackType: "Telnet Login Attempt",
    sourceIp: "192.168.1.100",
    targetService: "Telnet",
    port: 23,
    country: "Brazil",
    time: "05:03",
    volume: 611,
  },
  {
    id: "ev-6",
    attackType: "Port Scan",
    sourceIp: "203.0.113.45",
    targetService: "Multiple",
    port: "Multiple",
    country: "China",
    time: "05:01",
    volume: 432,
  },
];

export const SERVICE_SHARES: ServiceShare[] = [
  {
    name: "Web (HTTP/HTTPS)",
    key: "web",
    percentage: 41.2,
    color: "#2563eb", // Royal Blue
    count: 117289,
  },
  {
    name: "SSH",
    key: "ssh",
    percentage: 22.8,
    color: "#60a5fa", // Sky Blue
    count: 64918,
  },
  {
    name: "RDP",
    key: "rdp",
    percentage: 14.6,
    color: "#fb7185", // Coral / Salmon
    count: 41570,
  },
  {
    name: "FTP",
    key: "ftp",
    percentage: 8.7,
    color: "#f59e0b", // Golden Amber
    count: 24771,
  },
  {
    name: "Telnet",
    key: "telnet",
    percentage: 6.3,
    color: "#10b981", // Teal / Mint
    count: 17938,
  },
  {
    name: "Other",
    key: "other",
    percentage: 6.4,
    color: "#64748b", // Slate Gray
    count: 18246,
  },
];

export const TREND_DATA: DailyTrendPoint[] = [
  { date: "2024-10-24", label: "Oct 24", attacks: 58400 },
  { date: "2024-10-25", label: "Oct 25", attacks: 84200 },
  { date: "2024-10-26", label: "Oct 26", attacks: 65100 },
  { date: "2024-10-27", label: "Oct 27", attacks: 112800 },
  { date: "2024-10-28", label: "Oct 28", attacks: 138500 },
  { date: "2024-10-29", label: "Oct 29", attacks: 106400 },
  { date: "2024-10-30", label: "Oct 30", attacks: 184900, isPeak: true, callout: "284,732" },
];

export const TOP_TARGETED_SERVICES: TargetedPort[] = [
  { service: "SSH", port: 22, count: 64775, percentage: 100 },
  { service: "HTTP", port: 80, count: 52348, percentage: 80.8 },
  { service: "HTTPS", port: 443, count: 36021, percentage: 55.6 },
  { service: "RDP", port: 3389, count: 41506, percentage: 64.1 },
  { service: "FTP", port: 21, count: 24757, percentage: 38.2 },
  { service: "Telnet", port: 23, count: 17945, percentage: 27.7 },
  { service: "Other", port: "Various", count: 18593, percentage: 28.7 },
];

export const HONEYPOT_SERVICES: HoneypotServiceRow[] = [
  {
    service: "Web (HTTP/HTTPS)",
    port: "80 / 443",
    attacks24h: 117156,
    vsPrevious24h: 41,
    sparklineData: [28, 32, 29, 44, 52, 60, 58, 88, 102, 117],
    status: "Monitored",
  },
  {
    service: "SSH",
    port: "22",
    attacks24h: 64775,
    vsPrevious24h: 28,
    sparklineData: [42, 45, 41, 50, 48, 55, 52, 59, 61, 65],
    status: "Monitored",
  },
  {
    service: "RDP",
    port: "3389",
    attacks24h: 41506,
    vsPrevious24h: 22,
    sparklineData: [22, 38, 20, 39, 26, 36, 29, 41, 35, 42],
    status: "Monitored",
  },
  {
    service: "FTP",
    port: "21",
    attacks24h: 24757,
    vsPrevious24h: 16,
    sparklineData: [18, 20, 19, 21, 22, 23, 21, 24, 23, 25],
    status: "Monitored",
  },
  {
    service: "Telnet",
    port: "23",
    attacks24h: 17945,
    vsPrevious24h: 12,
    sparklineData: [12, 13, 14, 15, 14, 16, 15, 17, 16, 18],
    status: "Monitored",
  },
  {
    service: "Other",
    port: "Multiple",
    attacks24h: 18593,
    vsPrevious24h: 9,
    sparklineData: [14, 15, 14, 16, 15, 17, 16, 17, 18, 19],
    status: "Monitored",
  },
];
