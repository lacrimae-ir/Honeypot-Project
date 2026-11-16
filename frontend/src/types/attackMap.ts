export interface AttackMapKpi {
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

export interface AttackHub {
  id: string;
  name: string;
  attacks: number;
  cx: number;
  cy: number;
  color: string;
}

export interface AttackTrajectory {
  id: string;
  from: string;
  to: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  cx: number; // control point x for bezier curve
  cy: number; // control point y
  protocol: "Web" | "SSH" | "RDP" | "FTP" | "Telnet" | "Other";
  color: string;
}

export interface LiveAttackEvent {
  id: string;
  time: string;
  sourceIp: string;
  targetService: string;
  port: number | string;
  country: string;
  countryCode: string;
  flag: string;
  protocol: "Web" | "SSH" | "RDP" | "FTP" | "Telnet" | "Other";
  dotColor: string;
}

export interface CountryAttackSource {
  country: string;
  flag: string;
  percentage: number;
  attacks: number;
  barColor: string;
}

export interface TargetedServiceMetric {
  service: string;
  port: number | string;
  percentage: number;
  attacks: number;
  barColor: string;
}

export interface AttackTrendPoint {
  date: string;
  label: string;
  attacks: number;
}
