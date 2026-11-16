export interface TenantKpi {
  id: string;
  label: string;
  value: string;
  deltaPercent: number;
  comparisonText: string;
}

export interface TenantServiceContribution {
  id: string;
  name: string;
  volumeGb: number;
  percentage: number;
  color: string;
}

export interface TenantTrendPoint {
  date: string;
  volumeGb: number;
  isPeak?: boolean;
}

export interface TenantRecentEvent {
  id: string;
  timeUtc: string;
  service: string;
  serviceColor: string;
  sourceIp: string;
  eventDescription: string;
}

export interface TenantDownloadRequest {
  id: string;
  requestedOn: string;
  dataType: string;
  status: "Pending" | "Approved" | "Completed";
  actionType: "View" | "Download";
}

export interface TenantContributedHoneypot {
  id: string;
  name: string;
  service: string;
  serviceColor: string;
  type: string;
  location: string;
  flag: string;
  status: "Online" | "Offline" | "Degraded";
  data30Days: string;
}

// ----------------- Tenant Reports Types -----------------

export interface TenantReportKpi {
  id: string;
  label: string;
  value: string;
  subtitle?: string;
  deltaPercent?: number;
  comparisonText?: string;
}

export interface TenantReportCategory {
  id: string;
  name: string;
  count: number;
  percentage: number;
  color: string;
}

export interface TenantReportTrendPoint {
  date: string;
  label: string;
  count: number;
}

export interface TenantReportRow {
  id: string;
  title: string;
  description: string;
  category:
    | "Threat Intelligence"
    | "Attack Trend"
    | "Service Analysis"
    | "Malware Analysis"
    | "Vulnerability"
    | "Other";
  generated: string;
  size: string;
  format: "PDF" | "CSV" | "JSON";
}

export interface TenantReportTypeAction {
  id: string;
  title: string;
  description: string;
  iconName: "FilePlus" | "Download" | "Sliders" | "Calendar";
}
