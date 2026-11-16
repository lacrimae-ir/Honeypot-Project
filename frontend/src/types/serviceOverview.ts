export interface ServiceKpiMetric {
  id: string;
  label: string;
  value: string;
  deltaPercent: number;
  deltaDirection: "up" | "down";
  comparisonText: string;
  iconType: "target" | "hacker" | "globe" | "server";
  iconColor: string;
  iconBg: string;
}

export interface ServiceShareItem {
  id: string;
  name: string;
  shortName: string;
  attacks: number;
  percentage: number;
  color: string;
  changePercent: number;
}

export interface ServiceTrendDataPoint {
  date: string;
  label: string;
  ssh: number;
  http: number;
  rdp: number;
  ftp: number;
  telnet: number;
  other: number;
}

export interface HeatmapRegionRow {
  region: string;
  icon: string;
  // Intensity values from 0 to 10 for each service column
  values: {
    ssh: number;
    http: number;
    rdp: number;
    ftp: number;
    telnet: number;
    mysql: number;
    other: number;
  };
}

export interface ServiceInsightItem {
  service: string;
  title: string;
  description: string;
  iconBg: string;
  iconColor: string;
}
