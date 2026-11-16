export interface KpiMetric {
  id: string;
  label: string;
  value: string;
  changePercent: number;
  changeDirection: "up" | "down";
  comparisonText: string;
  isPositiveBad?: boolean; // In cybersecurity, an attack increase is a negative threat indicator
}

export interface ContinentAttack {
  id: string;
  name: string;
  count: number;
  percentage: number;
  x: number; // SVG coordinate percentage
  y: number;
  radius: number;
}

export interface AttackEvent {
  id: string;
  attackType: string;
  sourceIp: string;
  targetService: string;
  port: number | string;
  country: string;
  time: string;
  volume: number;
}

export interface ServiceShare {
  name: string;
  key: string;
  percentage: number;
  color: string;
  count: number;
}

export interface DailyTrendPoint {
  date: string;
  label: string;
  attacks: number;
  callout?: string;
  isPeak?: boolean;
}

export interface TargetedPort {
  service: string;
  port: number | string;
  count: number;
  percentage: number;
}

export interface HoneypotServiceRow {
  service: string;
  port: string;
  attacks24h: number;
  vsPrevious24h: number;
  sparklineData: number[];
  status: "Monitored" | "Degraded" | "Offline";
}
