export interface ThreatIntelKpi {
  id: string;
  label: string;
  value: string;
  changePercent: number;
  changeDirection: "up" | "down";
  comparisonText: string;
  isNegativeSentiment: boolean; // true = up is bad/threat increasing (red)
}

export interface ThreatLandscapeCountry {
  code: string;
  name: string;
  attacks: number;
  percentage: number;
}

export interface ThreatIntelAlert {
  id: string;
  severity: "HIGH" | "MEDIUM" | "INFO";
  title: string;
  description: string;
  timestamp?: string;
}

export interface AttackTimelinePoint {
  date: string;
  label: string;
  bruteForce: number;
  malware: number;
  c2: number;
  ddos: number;
  other: number;
}

export interface IntelHighlight {
  id: string;
  type: "trend" | "ransomware" | "c2" | "bruteforce";
  title: string;
  subtitle: string;
  accent: "rose" | "amber" | "sky" | "emerald";
}

export interface ThreatActor {
  name: string;
  activity: string;
  percentage: number;
}

export interface TtpTechnique {
  code: string;
  name: string;
  count: number;
  percentage: number;
}

export interface MalwareFamily {
  rank: number;
  name: string;
  count: number;
  percentage: number;
  color: string;
}

export interface IndicatorOfCompromise {
  id: string;
  type: "ip" | "domain" | "hash" | "url";
  value: string;
  country?: string;
  countryCode?: string;
  lastSeen: string;
  attempts: number;
}
