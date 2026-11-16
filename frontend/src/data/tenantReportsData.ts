import {
  TenantReportKpi,
  TenantReportCategory,
  TenantReportTrendPoint,
  TenantReportRow,
  TenantReportTypeAction,
} from "../types/tenant";

export const TENANT_REPORTS_KPIS: TenantReportKpi[] = [
  {
    id: "total_reports",
    label: "Total Reports",
    value: "47",
    deltaPercent: 18,
    comparisonText: "vs. previous 30 days",
  },
  {
    id: "latest_report",
    label: "Latest Report",
    value: "Oct 30, 2026 05:12 (UTC)",
    subtitle: "Global Honeypot Threat Landscape",
  },
  {
    id: "downloads_requested",
    label: "Downloads Requested",
    value: "12",
    deltaPercent: 33,
    comparisonText: "vs. previous 30 days",
  },
  {
    id: "total_data_volume",
    label: "Total Data Volume",
    value: "2.4 GB",
    deltaPercent: 27,
    comparisonText: "vs. previous 30 days",
  },
];

export const TENANT_REPORT_TRENDS: TenantReportTrendPoint[] = [
  { date: "2026-10-01", label: "Oct 1", count: 3 },
  { date: "2026-10-04", label: "Oct 4", count: 4 },
  { date: "2026-10-07", label: "Oct 7", count: 6 },
  { date: "2026-10-10", label: "Oct 10", count: 5 },
  { date: "2026-10-13", label: "Oct 13", count: 8 },
  { date: "2026-10-16", label: "Oct 16", count: 9 },
  { date: "2026-10-19", label: "Oct 19", count: 12 },
  { date: "2026-10-22", label: "Oct 22", count: 13 },
  { date: "2026-10-25", label: "Oct 25", count: 16 },
  { date: "2026-10-28", label: "Oct 28", count: 17 },
  { date: "2026-10-30", label: "Oct 30", count: 21 },
];

export const TENANT_REPORTS_BY_CATEGORY: TenantReportCategory[] = [
  {
    id: "threat_intel",
    name: "Threat Intelligence",
    count: 19,
    percentage: 40,
    color: "#3b82f6", // Blue
  },
  {
    id: "attack_trend",
    name: "Attack Trend",
    count: 9,
    percentage: 19,
    color: "#f59e0b", // Amber
  },
  {
    id: "service_analysis",
    name: "Service Analysis",
    count: 7,
    percentage: 15,
    color: "#06b6d4", // Cyan
  },
  {
    id: "malware_analysis",
    name: "Malware Analysis",
    count: 5,
    percentage: 11,
    color: "#a855f7", // Purple
  },
  {
    id: "vulnerability",
    name: "Vulnerability",
    count: 3,
    percentage: 6,
    color: "#10b981", // Emerald
  },
  {
    id: "other",
    name: "Other",
    count: 4,
    percentage: 9,
    color: "#64748b", // Slate
  },
];

export const TENANT_REPORT_TYPE_ACTIONS: TenantReportTypeAction[] = [
  {
    id: "request_new",
    title: "Request New Report",
    description: "Generate a custom report",
    iconName: "FilePlus",
  },
  {
    id: "download_report",
    title: "Download Report",
    description: "Access available reports",
    iconName: "Download",
  },
  {
    id: "report_settings",
    title: "Report Settings",
    description: "Configure report preferences",
    iconName: "Sliders",
  },
  {
    id: "report_schedule",
    title: "Report Schedule",
    description: "Manage automated reports",
    iconName: "Calendar",
  },
];

export const TENANT_RECENT_REPORTS: TenantReportRow[] = [
  {
    id: "rep-1",
    title: "Global Honeypot Threat Landscape Q3 2026",
    description: "Comprehensive analysis of global attack trends and threat actors.",
    category: "Threat Intelligence",
    generated: "Oct 30, 2026 05:12",
    size: "1.2 GB",
    format: "PDF",
  },
  {
    id: "rep-2",
    title: "Top 10 Attacks by Service (Last 30 Days)",
    description: "Most targeted services and attack patterns.",
    category: "Attack Trend",
    generated: "Oct 28, 2026 16:47",
    size: "458 MB",
    format: "PDF",
  },
  {
    id: "rep-3",
    title: "Malware Analysis Report",
    description: "Analysis of malware families and delivery methods.",
    category: "Malware Analysis",
    generated: "Oct 27, 2026 09:21",
    size: "312 MB",
    format: "PDF",
  },
  {
    id: "rep-4",
    title: "Vulnerability Insights",
    description: "Detected vulnerabilities from honeypot interactions.",
    category: "Vulnerability",
    generated: "Oct 25, 2026 14:55",
    size: "187 MB",
    format: "CSV",
  },
  {
    id: "rep-5",
    title: "Service Exploitation Analysis",
    description: "Detailed view of exploitation attempts per service.",
    category: "Service Analysis",
    generated: "Oct 22, 2026 11:32",
    size: "276 MB",
    format: "PDF",
  },
  {
    id: "rep-6",
    title: "Country Attribution Report",
    description: "Origin and distribution of attack sources.",
    category: "Threat Intelligence",
    generated: "Oct 18, 2026 07:16",
    size: "198 MB",
    format: "JSON",
  },
  {
    id: "rep-7",
    title: "IoT Honeypot Activity Report",
    description: "Attacks and patterns from IoT honeypots.",
    category: "Service Analysis",
    generated: "Oct 15, 2026 13:40",
    size: "142 MB",
    format: "PDF",
  },
];
