import {
  TenantKpi,
  TenantServiceContribution,
  TenantTrendPoint,
  TenantRecentEvent,
  TenantDownloadRequest,
  TenantContributedHoneypot,
} from "../types/tenant";

export const TENANT_KPIS: TenantKpi[] = [
  {
    id: "data_contributed",
    label: "Total Data Contributed",
    value: "1.82 TB",
    deltaPercent: 24,
    comparisonText: "vs. previous 30 days",
  },
  {
    id: "active_honeypots",
    label: "Active Honeypots",
    value: "12",
    deltaPercent: 8,
    comparisonText: "vs. previous 30 days (+1)",
  },
  {
    id: "total_events",
    label: "Total Events",
    value: "4.8M",
    deltaPercent: 36,
    comparisonText: "vs. previous 30 days",
  },
  {
    id: "unique_ips",
    label: "Unique IPs Captured",
    value: "68,421",
    deltaPercent: 28,
    comparisonText: "vs. previous 30 days",
  },
];

export const TENANT_SERVICE_CONTRIBUTIONS: TenantServiceContribution[] = [
  {
    id: "ssh",
    name: "SSH",
    volumeGb: 612.4,
    percentage: 33.6,
    color: "#38bdf8", // Sky blue
  },
  {
    id: "http_https",
    name: "HTTP/HTTPS",
    volumeGb: 458.7,
    percentage: 25.2,
    color: "#34d399", // Emerald green
  },
  {
    id: "rdp",
    name: "RDP",
    volumeGb: 312.6,
    percentage: 17.1,
    color: "#a78bfa", // Purple
  },
  {
    id: "telnet",
    name: "Telnet",
    volumeGb: 181.5,
    percentage: 10.0,
    color: "#f472b6", // Pink
  },
  {
    id: "ftp",
    name: "FTP",
    volumeGb: 96.8,
    percentage: 5.3,
    color: "#fb923c", // Orange
  },
  {
    id: "mysql",
    name: "MySQL",
    volumeGb: 72.4,
    percentage: 4.0,
    color: "#22d3ee", // Cyan
  },
  {
    id: "smb",
    name: "SMB",
    volumeGb: 56.3,
    percentage: 3.1,
    color: "#818cf8", // Indigo
  },
  {
    id: "other",
    name: "Other",
    volumeGb: 37.9,
    percentage: 2.1,
    color: "#94a3b8", // Slate
  },
];

export const TENANT_TREND_POINTS: TenantTrendPoint[] = [
  { date: "Oct 1", volumeGb: 58 },
  { date: "Oct 4", volumeGb: 72 },
  { date: "Oct 7", volumeGb: 95 },
  { date: "Oct 10", volumeGb: 88 },
  { date: "Oct 13", volumeGb: 124 },
  { date: "Oct 16", volumeGb: 142 },
  { date: "Oct 19", volumeGb: 130 },
  { date: "Oct 22", volumeGb: 175 },
  { date: "Oct 24", volumeGb: 212.6, isPeak: true },
  { date: "Oct 27", volumeGb: 198 },
  { date: "Oct 30", volumeGb: 228 },
];

export const TENANT_RECENT_EVENTS: TenantRecentEvent[] = [
  {
    id: "ev-01",
    timeUtc: "Oct 30, 2026 05:12",
    service: "SSH",
    serviceColor: "#38bdf8",
    sourceIp: "185.220.101.23",
    eventDescription: "Brute force attempt (22)",
  },
  {
    id: "ev-02",
    timeUtc: "Oct 30, 2026 04:37",
    service: "HTTP/HTTPS",
    serviceColor: "#34d399",
    sourceIp: "154.12.87.66",
    eventDescription: "Web shell upload attempt",
  },
  {
    id: "ev-03",
    timeUtc: "Oct 30, 2026 03:21",
    service: "RDP",
    serviceColor: "#a78bfa",
    sourceIp: "103.45.67.12",
    eventDescription: "RDP login attempt",
  },
  {
    id: "ev-04",
    timeUtc: "Oct 30, 2026 02:56",
    service: "Telnet",
    serviceColor: "#f472b6",
    sourceIp: "78.21.34.56",
    eventDescription: "Telnet command injection",
  },
  {
    id: "ev-05",
    timeUtc: "Oct 30, 2026 01:48",
    service: "FTP",
    serviceColor: "#fb923c",
    sourceIp: "192.168.1.100",
    eventDescription: "Anonymous login attempt",
  },
];

export const TENANT_DOWNLOAD_REQUESTS: TenantDownloadRequest[] = [
  {
    id: "#DWL-20261030-001",
    requestedOn: "Oct 30, 2026 04:12",
    dataType: "Raw Logs (SSH)",
    status: "Pending",
    actionType: "View",
  },
  {
    id: "#DWL-20261029-008",
    requestedOn: "Oct 29, 2026 16:47",
    dataType: "PCAP (HTTP/HTTPS)",
    status: "Approved",
    actionType: "Download",
  },
  {
    id: "#DWL-20261028-015",
    requestedOn: "Oct 28, 2026 11:32",
    dataType: "Processed Logs",
    status: "Completed",
    actionType: "Download",
  },
  {
    id: "#DWL-20261027-003",
    requestedOn: "Oct 27, 2026 09:21",
    dataType: "PCAP (RDP)",
    status: "Completed",
    actionType: "Download",
  },
];

export const TENANT_CONTRIBUTED_HONEYPOTS: TenantContributedHoneypot[] = [
  {
    id: "hp-01",
    name: "ssh-01",
    service: "SSH",
    serviceColor: "#38bdf8",
    type: "Low Interaction",
    location: "Singapore",
    flag: "🇸🇬",
    status: "Online",
    data30Days: "278.4 GB",
  },
  {
    id: "hp-02",
    name: "web-01",
    service: "HTTP/HTTPS",
    serviceColor: "#34d399",
    type: "Low Interaction",
    location: "United States",
    flag: "🇺🇸",
    status: "Online",
    data30Days: "212.7 GB",
  },
  {
    id: "hp-03",
    name: "rdp-01",
    service: "RDP",
    serviceColor: "#a78bfa",
    type: "Medium Interaction",
    location: "Germany",
    flag: "🇩🇪",
    status: "Online",
    data30Days: "186.5 GB",
  },
  {
    id: "hp-04",
    name: "telnet-01",
    service: "Telnet",
    serviceColor: "#f472b6",
    type: "Low Interaction",
    location: "Brazil",
    flag: "🇧🇷",
    status: "Online",
    data30Days: "102.3 GB",
  },
  {
    id: "hp-05",
    name: "ftp-01",
    service: "FTP",
    serviceColor: "#fb923c",
    type: "Low Interaction",
    location: "Japan",
    flag: "🇯🇵",
    status: "Online",
    data30Days: "67.8 GB",
  },
];
