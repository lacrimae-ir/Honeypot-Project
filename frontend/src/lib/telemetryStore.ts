export interface TelemetryAttack {
  id: string;
  time: string;
  timestamp: number;
  severity: "CRITICAL" | "HIGH" | "WARNING" | "LOW";
  targetNode: string;
  sourceIp: string;
  country: string;
  countryCode: string;
  service: string;
  pattern: string;
  cveOrType: string;
  isNew?: boolean;
}

export interface VelocityTrendPoint {
  date: string;
  total: number;
  ssh: number;
  http: number;
  other: number;
  isLive?: boolean;
}

export interface NodeStat {
  id: string;
  name: string;
  service: string;
  port: string;
  type: string;
  location: string;
  uptime: string;
  volumeGb: number;
  eventsCount: number;
  status: "Online" | "Degraded" | "Maintenance";
  lastHitTime?: number;
}

export interface CountryOriginStat {
  name: string;
  code: string;
  ips: number;
  percentage: number;
  color: string;
}

export interface ExploitStat {
  cve: string;
  name: string;
  hitsCount: number;
  tag: string;
}

export interface TelemetrySnapshot {
  totalEvents: number;
  uniqueIpsCount: number;
  countriesCount: number;
  totalDataGb: number;
  hitCount: number;
  lastHitTime: string | null;
  lastHitNode: string | null;
  lastHitCountry: string | null;
  lastHitSeverity: string | null;
  recentAlerts: TelemetryAttack[];
  severityCounts: {
    critical: number;
    high: number;
    medium: number;
    low: number;
  };
  sessionSeverityCounts: {
    critical: number;
    high: number;
    medium: number;
    low: number;
  };
  serviceHits: Record<string, number>;
  targetedPortHits: Record<string, number>;
  dailyTrend: Array<{ date: string; label: string; attacks: number }>;
  serviceTrend7Days: Array<{
    date: string;
    label: string;
    ssh: number;
    http: number;
    rdp: number;
    ftp: number;
    telnet: number;
    other: number;
  }>;
  continentHits: Record<string, number>;
  serviceVolumes: Record<string, number>;
  velocityTrend: VelocityTrendPoint[];
  nodeStats: Record<string, NodeStat>;
  countryStats: CountryOriginStat[];
  exploitStats: ExploitStat[];
  threatIntel: ThreatIntelSnapshot;
  reports: TenantReportSnapshot;
}

export interface TenantReportSnapshot {
  totalReportsCount: number;
  downloadsCount: number;
  reportTrends: Array<{ date: string; label: string; count: number }>;
  categories: Array<{
    id: string;
    name: string;
    count: number;
    percentage: number;
    color: string;
  }>;
  recentReports: Array<{
    id: string;
    title: string;
    description: string;
    category: string;
    generated: string;
    size: string;
    format: "PDF" | "CSV" | "JSON";
  }>;
}

export interface ThreatIntelSnapshot {
  activeActorsCount: number;
  maliciousIpsCount: number;
  malwareFamiliesCount: number;
  ttpsObservedCount: number;
  actors: Array<{
    name: string;
    activity: string;
    count: number;
    percentage: number;
  }>;
  ttps: Array<{
    code: string;
    name: string;
    count: number;
    percentage: number;
  }>;
  malwareFamilies: Array<{
    rank: number;
    name: string;
    count: number;
    percentage: number;
    color: string;
  }>;
  attackTimeline: Array<{
    date: string;
    label: string;
    bruteForce: number;
    malware: number;
    c2: number;
    ddos: number;
    other: number;
  }>;
  countryAttacks: Record<string, number>;
  topThreatCountries: Array<{
    code: string;
    name: string;
    attacks: number;
    percentage: number;
  }>;
  recentIntelAlerts: Array<{
    id: string;
    severity: "HIGH" | "MEDIUM" | "INFO";
    title: string;
    description: string;
    timestamp: string;
  }>;
  iocs: Array<{
    id: string;
    type: "ip" | "domain" | "hash" | "url";
    value: string;
    country?: string;
    countryCode?: string;
    lastSeen: string;
    attempts: number;
  }>;
}

const DEFAULT_VELOCITY_TREND: VelocityTrendPoint[] = [
  { date: "Oct 1", total: 0, ssh: 0, http: 0, other: 0 },
  { date: "Oct 4", total: 0, ssh: 0, http: 0, other: 0 },
  { date: "Oct 7", total: 0, ssh: 0, http: 0, other: 0 },
  { date: "Oct 10", total: 0, ssh: 0, http: 0, other: 0 },
  { date: "Oct 13", total: 0, ssh: 0, http: 0, other: 0 },
  { date: "Oct 16", total: 0, ssh: 0, http: 0, other: 0 },
  { date: "Oct 19", total: 0, ssh: 0, http: 0, other: 0 },
  { date: "Oct 22", total: 0, ssh: 0, http: 0, other: 0 },
  { date: "Oct 24", total: 0, ssh: 0, http: 0, other: 0 },
  { date: "Oct 27", total: 0, ssh: 0, http: 0, other: 0 },
  { date: "Live Now", total: 0, ssh: 0, http: 0, other: 0, isLive: true },
];

const DEFAULT_COUNTRY_STATS: CountryOriginStat[] = [
  { name: "China", code: "CN", ips: 0, percentage: 0, color: "#f43f5e" },
  { name: "Russia", code: "RU", ips: 0, percentage: 0, color: "#f97316" },
  { name: "United States", code: "US", ips: 0, percentage: 0, color: "#38bdf8" },
  { name: "Netherlands", code: "NL", ips: 0, percentage: 0, color: "#34d399" },
  { name: "Brazil", code: "BR", ips: 0, percentage: 0, color: "#a78bfa" },
  { name: "Other (Global)", code: "OTH", ips: 0, percentage: 0, color: "#64748b" },
];

const DEFAULT_NODE_STATS: Record<string, NodeStat> = {
  "ssh-01": {
    id: "node-1",
    name: "ssh-01",
    service: "SSH",
    port: "Port 22",
    type: "Low Interaction",
    location: "Singapore",
    uptime: "100.0%",
    volumeGb: 0,
    eventsCount: 0,
    status: "Online",
  },
  "web-01": {
    id: "node-2",
    name: "web-01",
    service: "HTTP/HTTPS",
    port: "Ports 80/443",
    type: "Low Interaction",
    location: "United States",
    uptime: "100.0%",
    volumeGb: 0,
    eventsCount: 0,
    status: "Online",
  },
  "rdp-01": {
    id: "node-3",
    name: "rdp-01",
    service: "RDP",
    port: "Port 3389",
    type: "Med Interaction",
    location: "Germany",
    uptime: "100.0%",
    volumeGb: 0,
    eventsCount: 0,
    status: "Online",
  },
  "telnet-01": {
    id: "node-4",
    name: "telnet-01",
    service: "Telnet",
    port: "Port 23",
    type: "Low Interaction",
    location: "Brazil",
    uptime: "100.0%",
    volumeGb: 0,
    eventsCount: 0,
    status: "Online",
  },
  "ftp-01": {
    id: "node-5",
    name: "ftp-01",
    service: "FTP",
    port: "Port 21",
    type: "Low Interaction",
    location: "Japan",
    uptime: "100.0%",
    volumeGb: 0,
    eventsCount: 0,
    status: "Online",
  },
  "mysql-01": {
    id: "node-6",
    name: "mysql-01",
    service: "MySQL",
    port: "Port 3306",
    type: "Low Interaction",
    location: "United Kingdom",
    uptime: "100.0%",
    volumeGb: 0,
    eventsCount: 0,
    status: "Online",
  },
};

const DEFAULT_EXPLOIT_STATS: ExploitStat[] = [
  { cve: "CVE-2024-6387", name: "regreSSHion OpenSSH RCE", hitsCount: 0, tag: "SSH" },
  { cve: "Mirai v2 Botnet", name: "Default Credential Spray", hitsCount: 0, tag: "Telnet" },
  { cve: "CVE-2023-46604", name: "ActiveMQ Deserialization", hitsCount: 0, tag: "HTTP" },
  { cve: "CVE-2021-44228", name: "Log4j JNDI Exploit String", hitsCount: 0, tag: "HTTP" },
];

const DEFAULT_THREAT_INTEL: ThreatIntelSnapshot = {
  activeActorsCount: 0,
  maliciousIpsCount: 0,
  malwareFamiliesCount: 0,
  ttpsObservedCount: 0,
  actors: [
    { name: "APT28 (Fancy Bear)", activity: "Espionage / Intrusion", count: 0, percentage: 0 },
    { name: "Lazarus Group", activity: "Financial Theft", count: 0, percentage: 0 },
    { name: "Muddy Water", activity: "Data Theft", count: 0, percentage: 0 },
    { name: "LockBit", activity: "Ransomware", count: 0, percentage: 0 },
    { name: "FIN7", activity: "Financial Fraud", count: 0, percentage: 0 },
  ],
  ttps: [
    { code: "T1110", name: "Brute Force", count: 0, percentage: 0 },
    { code: "T1059", name: "Command Shell", count: 0, percentage: 0 },
    { code: "T1204", name: "Malicious Execution", count: 0, percentage: 0 },
    { code: "T1041", name: "Data Exfiltration", count: 0, percentage: 0 },
    { code: "T1071", name: "C2 Communication", count: 0, percentage: 0 },
  ],
  malwareFamilies: [
    { rank: 1, name: "Mirai", count: 0, percentage: 0, color: "#38bdf8" },
    { rank: 2, name: "LockBit", count: 0, percentage: 0, color: "#22d3ee" },
    { rank: 3, name: "Emotet", count: 0, percentage: 0, color: "#818cf8" },
    { rank: 4, name: "TrickBot", count: 0, percentage: 0, color: "#a855f7" },
    { rank: 5, name: "RedLine", count: 0, percentage: 0, color: "#f43f5e" },
  ],
  attackTimeline: [
    { date: "Oct 24", label: "Oct 24", bruteForce: 0, malware: 0, c2: 0, ddos: 0, other: 0 },
    { date: "Oct 25", label: "Oct 25", bruteForce: 0, malware: 0, c2: 0, ddos: 0, other: 0 },
    { date: "Oct 26", label: "Oct 26", bruteForce: 0, malware: 0, c2: 0, ddos: 0, other: 0 },
    { date: "Oct 27", label: "Oct 27", bruteForce: 0, malware: 0, c2: 0, ddos: 0, other: 0 },
    { date: "Oct 28", label: "Oct 28", bruteForce: 0, malware: 0, c2: 0, ddos: 0, other: 0 },
    { date: "Oct 29", label: "Oct 29", bruteForce: 0, malware: 0, c2: 0, ddos: 0, other: 0 },
    { date: "Oct 30", label: "Oct 30", bruteForce: 0, malware: 0, c2: 0, ddos: 0, other: 0 },
  ],
  countryAttacks: {
    US: 0,
    CN: 0,
    DE: 0,
    IN: 0,
    RU: 0,
    BR: 0,
    ID: 0,
    NL: 0,
    SG: 0,
  },
  topThreatCountries: [
    { code: "US", name: "United States", attacks: 0, percentage: 0 },
    { code: "CN", name: "China", attacks: 0, percentage: 0 },
    { code: "DE", name: "Germany", attacks: 0, percentage: 0 },
    { code: "IN", name: "India", attacks: 0, percentage: 0 },
    { code: "RU", name: "Russia", attacks: 0, percentage: 0 },
  ],
  recentIntelAlerts: [],
  iocs: [],
};

const DEFAULT_REPORTS: TenantReportSnapshot = {
  totalReportsCount: 0,
  downloadsCount: 0,
  reportTrends: [
    { date: "2026-10-01", label: "Oct 1", count: 0 },
    { date: "2026-10-04", label: "Oct 4", count: 0 },
    { date: "2026-10-07", label: "Oct 7", count: 0 },
    { date: "2026-10-10", label: "Oct 10", count: 0 },
    { date: "2026-10-13", label: "Oct 13", count: 0 },
    { date: "2026-10-16", label: "Oct 16", count: 0 },
    { date: "2026-10-19", label: "Oct 19", count: 0 },
    { date: "2026-10-22", label: "Oct 22", count: 0 },
    { date: "2026-10-25", label: "Oct 25", count: 0 },
    { date: "2026-10-28", label: "Oct 28", count: 0 },
    { date: "2026-10-30", label: "Oct 30", count: 0 },
  ],
  categories: [
    { id: "threat_intel", name: "Threat Intelligence", count: 0, percentage: 0, color: "#3b82f6" },
    { id: "attack_trend", name: "Attack Trend", count: 0, percentage: 0, color: "#f59e0b" },
    { id: "service_analysis", name: "Service Analysis", count: 0, percentage: 0, color: "#06b6d4" },
    { id: "malware_analysis", name: "Malware Analysis", count: 0, percentage: 0, color: "#a855f7" },
    { id: "vulnerability", name: "Vulnerability", count: 0, percentage: 0, color: "#10b981" },
    { id: "other", name: "Other", count: 0, percentage: 0, color: "#64748b" },
  ],
  recentReports: [],
};

const SAMPLE_ATTACK_PRESETS = [
  {
    service: "SSH",
    targetNode: "ssh-01",
    pattern: "CVE-2024-6387 regreSSHion memory corruption probe",
    cveOrType: "CVE-2024-6387",
    severity: "CRITICAL" as const,
    actor: "APT28 (Fancy Bear)",
    ttpCode: "T1110",
    malware: "Emotet",
    category: "bruteForce" as const,
    c2Domain: "update-service-cdn.org",
    hash: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
  },
  {
    service: "HTTP/HTTPS",
    targetNode: "web-01",
    pattern: "Log4Shell JNDI injection string ${jndi:ldap://...}",
    cveOrType: "CVE-2021-44228",
    severity: "CRITICAL" as const,
    actor: "Lazarus Group",
    ttpCode: "T1059",
    malware: "TrickBot",
    category: "c2" as const,
    c2Domain: "c2-relay01.darktelecom.ru",
    hash: "4a5e1e4baab89f3a32518a88c31bc87f618f76673e2cc77ab2127b7afdeda33b",
  },
  {
    service: "RDP",
    targetNode: "rdp-01",
    pattern: "CredSSP brute force credential spraying",
    cveOrType: "Brute Force",
    severity: "HIGH" as const,
    actor: "FIN7",
    ttpCode: "T1110",
    malware: "RedLine",
    category: "bruteForce" as const,
    c2Domain: "secure-login-verify.net",
    hash: "d41d8cd98f00b204e9800998ecf8427e00000000000000000000000000000000",
  },
  {
    service: "Telnet",
    targetNode: "telnet-01",
    pattern: "Mirai Botnet default login attempt (admin:admin)",
    cveOrType: "Mirai v2 Botnet",
    severity: "HIGH" as const,
    actor: "Lazarus Group",
    ttpCode: "T1204",
    malware: "Mirai",
    category: "malware" as const,
    c2Domain: "api-session-token.cc",
    hash: "9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08",
  },
  {
    service: "MySQL",
    targetNode: "mysql-01",
    pattern: "SQL injection union select authentication bypass",
    cveOrType: "SQL Injection",
    severity: "WARNING" as const,
    actor: "Muddy Water",
    ttpCode: "T1041",
    malware: "RedLine",
    category: "other" as const,
    c2Domain: "auth-cloud-gateway.xyz",
    hash: "7c222fb2927d828af22f592134e8932480637c0d",
  },
  {
    service: "FTP",
    targetNode: "ftp-01",
    pattern: "SITE EXEC command execution buffer test",
    cveOrType: "CVE-2023-3824",
    severity: "WARNING" as const,
    actor: "LockBit",
    ttpCode: "T1071",
    malware: "LockBit",
    category: "ddos" as const,
    c2Domain: "payload-delivery-edge.net",
    hash: "2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c",
  },
];

const SAMPLE_COUNTRIES = [
  { name: "China", code: "CN", ipRange: "114.119." },
  { name: "Russia", code: "RU", ipRange: "185.220." },
  { name: "United States", code: "US", ipRange: "198.51." },
  { name: "Germany", code: "DE", ipRange: "194.36." },
  { name: "India", code: "IN", ipRange: "103.21." },
  { name: "Netherlands", code: "NL", ipRange: "45.146." },
  { name: "Brazil", code: "BR", ipRange: "177.129." },
  { name: "Indonesia", code: "ID", ipRange: "103.247." },
  { name: "Singapore", code: "SG", ipRange: "103.116." },
];

class TelemetryStore {
  private totalEvents = 0;
  private uniqueIps = new Set<string>();
  private uniqueCountries = new Set<string>();
  private baseUniqueCount = 0;
  private totalDataGb = 0.0;
  private hitCount = 0;
  private lastHitTime: string | null = null;
  private lastHitNode: string | null = null;
  private lastHitCountry: string | null = null;
  private lastHitSeverity: string | null = null;
  private recentAlerts: TelemetryAttack[] = [];
  private severityCounts = {
    critical: 0,
    high: 0,
    medium: 0,
    low: 0,
  };
  private sessionSeverityCounts = {
    critical: 0,
    high: 0,
    medium: 0,
    low: 0,
  };
  private serviceHits: Record<string, number> = {
    "Web (HTTP/HTTPS)": 0,
    SSH: 0,
    "HTTP/HTTPS": 0,
    RDP: 0,
    FTP: 0,
    Telnet: 0,
    MySQL: 0,
    Other: 0,
  };
  private targetedPortHits: Record<string, number> = {
    "SSH (22)": 0,
    "HTTP (80)": 0,
    "HTTPS (443)": 0,
    "RDP (3389)": 0,
    "FTP (21)": 0,
    "Telnet (23)": 0,
    "Other (Various)": 0,
  };
  private dailyTrend: Array<{ date: string; label: string; attacks: number }> = [
    { date: "2024-10-24", label: "Oct 24", attacks: 0 },
    { date: "2024-10-25", label: "Oct 25", attacks: 0 },
    { date: "2024-10-26", label: "Oct 26", attacks: 0 },
    { date: "2024-10-27", label: "Oct 27", attacks: 0 },
    { date: "2024-10-28", label: "Oct 28", attacks: 0 },
    { date: "2024-10-29", label: "Oct 29", attacks: 0 },
    { date: "2024-10-30", label: "Oct 30", attacks: 0 },
  ];
  private serviceTrend7Days: Array<{
    date: string;
    label: string;
    ssh: number;
    http: number;
    rdp: number;
    ftp: number;
    telnet: number;
    other: number;
  }> = [
    { date: "Oct 24", label: "Oct 24", ssh: 0, http: 0, rdp: 0, ftp: 0, telnet: 0, other: 0 },
    { date: "Oct 25", label: "Oct 25", ssh: 0, http: 0, rdp: 0, ftp: 0, telnet: 0, other: 0 },
    { date: "Oct 26", label: "Oct 26", ssh: 0, http: 0, rdp: 0, ftp: 0, telnet: 0, other: 0 },
    { date: "Oct 27", label: "Oct 27", ssh: 0, http: 0, rdp: 0, ftp: 0, telnet: 0, other: 0 },
    { date: "Oct 28", label: "Oct 28", ssh: 0, http: 0, rdp: 0, ftp: 0, telnet: 0, other: 0 },
    { date: "Oct 29", label: "Oct 29", ssh: 0, http: 0, rdp: 0, ftp: 0, telnet: 0, other: 0 },
    { date: "Oct 30", label: "Oct 30", ssh: 0, http: 0, rdp: 0, ftp: 0, telnet: 0, other: 0 },
  ];
  private continentHits: Record<string, number> = {
    na: 0,
    sa: 0,
    eu: 0,
    af: 0,
    as: 0,
    oc: 0,
  };
  private serviceVolumes: Record<string, number> = {
    SSH: 0,
    "HTTP/HTTPS": 0,
    RDP: 0,
    Telnet: 0,
    FTP: 0,
    MySQL: 0,
  };
  private velocityTrend: VelocityTrendPoint[] = JSON.parse(JSON.stringify(DEFAULT_VELOCITY_TREND));
  private nodeStats: Record<string, NodeStat> = JSON.parse(JSON.stringify(DEFAULT_NODE_STATS));
  private countryStats: CountryOriginStat[] = JSON.parse(JSON.stringify(DEFAULT_COUNTRY_STATS));
  private exploitStats: ExploitStat[] = JSON.parse(JSON.stringify(DEFAULT_EXPLOIT_STATS));
  private threatIntel: ThreatIntelSnapshot = JSON.parse(JSON.stringify(DEFAULT_THREAT_INTEL));
  private reports: TenantReportSnapshot = JSON.parse(JSON.stringify(DEFAULT_REPORTS));

  public getSnapshot(): TelemetrySnapshot {
    return {
      totalEvents: this.totalEvents,
      uniqueIpsCount: this.baseUniqueCount + this.uniqueIps.size,
      countriesCount: this.uniqueCountries.size,
      totalDataGb: Number(this.totalDataGb.toFixed(2)),
      hitCount: this.hitCount,
      lastHitTime: this.lastHitTime,
      lastHitNode: this.lastHitNode,
      lastHitCountry: this.lastHitCountry,
      lastHitSeverity: this.lastHitSeverity,
      recentAlerts: this.recentAlerts.slice(0, 15),
      severityCounts: { ...this.severityCounts },
      sessionSeverityCounts: { ...this.sessionSeverityCounts },
      serviceHits: { ...this.serviceHits },
      targetedPortHits: { ...this.targetedPortHits },
      dailyTrend: JSON.parse(JSON.stringify(this.dailyTrend)),
      serviceTrend7Days: JSON.parse(JSON.stringify(this.serviceTrend7Days)),
      continentHits: { ...this.continentHits },
      serviceVolumes: { ...this.serviceVolumes },
      velocityTrend: JSON.parse(JSON.stringify(this.velocityTrend)),
      nodeStats: JSON.parse(JSON.stringify(this.nodeStats)),
      countryStats: JSON.parse(JSON.stringify(this.countryStats)),
      exploitStats: JSON.parse(JSON.stringify(this.exploitStats)),
      threatIntel: JSON.parse(JSON.stringify(this.threatIntel)),
      reports: JSON.parse(JSON.stringify(this.reports)),
    };
  }

  public addAttack(input?: Partial<TelemetryAttack>): TelemetryAttack {
    this.totalEvents += 1;
    this.hitCount += 1;
    this.totalDataGb += 0.012; // ~12MB payload

    const now = new Date();
    const hours = String(now.getUTCHours()).padStart(2, "0");
    const mins = String(now.getUTCMinutes()).padStart(2, "0");
    const secs = String(now.getUTCSeconds()).padStart(2, "0");
    const timeStr = `${hours}:${mins}:${secs} UTC`;
    this.lastHitTime = timeStr;

    // Pick random preset if not provided
    const randomPreset =
      SAMPLE_ATTACK_PRESETS[Math.floor(Math.random() * SAMPLE_ATTACK_PRESETS.length)];
    const randomCountry = SAMPLE_COUNTRIES[Math.floor(Math.random() * SAMPLE_COUNTRIES.length)];
    const randomIp = `${randomCountry.ipRange}${Math.floor(Math.random() * 254) + 1}.${
      Math.floor(Math.random() * 254) + 1
    }`;

    const attack: TelemetryAttack = {
      id: `HIT-${String(this.hitCount).padStart(4, "0")}`,
      time: timeStr,
      timestamp: Date.now(),
      severity: input?.severity || randomPreset.severity,
      targetNode: input?.targetNode || randomPreset.targetNode,
      sourceIp: input?.sourceIp || randomIp,
      country: input?.country || randomCountry.name,
      countryCode: input?.countryCode || randomCountry.code,
      service: input?.service || randomPreset.service,
      pattern: input?.pattern || randomPreset.pattern,
      cveOrType: input?.cveOrType || randomPreset.cveOrType,
      isNew: true,
    };

    this.lastHitNode = attack.targetNode;
    this.lastHitCountry = attack.country;
    this.lastHitSeverity = attack.severity;
    this.uniqueIps.add(attack.sourceIp);
    this.uniqueCountries.add(attack.country);

    // 1. Update service hits & targeted ports dynamically
    const s = (attack.service || "").toUpperCase();
    if (s.includes("SSH")) {
      this.serviceHits["SSH"] += 1;
      this.targetedPortHits["SSH (22)"] += 1;
    } else if (s.includes("HTTP") || s.includes("WEB")) {
      this.serviceHits["Web (HTTP/HTTPS)"] = (this.serviceHits["Web (HTTP/HTTPS)"] || 0) + 1;
      this.serviceHits["HTTP/HTTPS"] = (this.serviceHits["HTTP/HTTPS"] || 0) + 1;
      if (Math.random() > 0.45) {
        this.targetedPortHits["HTTP (80)"] += 1;
      } else {
        this.targetedPortHits["HTTPS (443)"] += 1;
      }
    } else if (s.includes("RDP")) {
      this.serviceHits["RDP"] += 1;
      this.targetedPortHits["RDP (3389)"] += 1;
    } else if (s.includes("FTP")) {
      this.serviceHits["FTP"] += 1;
      this.targetedPortHits["FTP (21)"] += 1;
    } else if (s.includes("TELNET")) {
      this.serviceHits["Telnet"] += 1;
      this.targetedPortHits["Telnet (23)"] += 1;
    } else if (s.includes("MYSQL") || s.includes("SQL")) {
      this.serviceHits["MySQL"] = (this.serviceHits["MySQL"] || 0) + 1;
      this.targetedPortHits["Other (Various)"] += 1;
    } else {
      this.serviceHits["Other"] += 1;
      this.targetedPortHits["Other (Various)"] += 1;
    }

    // 2. Update daily trend (today's live count reflects current session hits)
    if (this.dailyTrend.length > 0) {
      this.dailyTrend[this.dailyTrend.length - 1].attacks = this.hitCount;
    }

    // 2b. Update 7-day multi-service trend for Service Overview
    if (this.serviceTrend7Days.length > 0) {
      const today7 = this.serviceTrend7Days[this.serviceTrend7Days.length - 1];
      today7.ssh = this.serviceHits["SSH"] || 0;
      today7.http =
        (this.serviceHits["HTTP/HTTPS"] || 0) + (this.serviceHits["Web (HTTP/HTTPS)"] || 0);
      today7.rdp = this.serviceHits["RDP"] || 0;
      today7.ftp = this.serviceHits["FTP"] || 0;
      today7.telnet = this.serviceHits["Telnet"] || 0;
      today7.other = (this.serviceHits["Other"] || 0) + (this.serviceHits["MySQL"] || 0);
    }

    // 3. Update continent origins
    const cCode = attack.countryCode.toUpperCase();
    if (["CN", "SG", "ID", "JP", "IN", "KR"].includes(cCode)) {
      this.continentHits["as"] += 1;
    } else if (["US", "CA", "MX"].includes(cCode)) {
      this.continentHits["na"] += 1;
    } else if (["BR", "AR", "CL", "CO"].includes(cCode)) {
      this.continentHits["sa"] += 1;
    } else if (["DE", "NL", "RU", "GB", "FR", "IT"].includes(cCode)) {
      this.continentHits["eu"] += 1;
    } else if (["AU", "NZ"].includes(cCode)) {
      this.continentHits["oc"] += 1;
    } else {
      this.continentHits["af"] += 1;
    }

    // 4. Update severity breakdown
    const sevKey = attack.severity.toLowerCase() as "critical" | "high" | "medium" | "low";
    if (this.severityCounts[sevKey] !== undefined) {
      this.severityCounts[sevKey] += 1;
      this.sessionSeverityCounts[sevKey] += 1;
    } else {
      this.severityCounts.medium += 1;
      this.sessionSeverityCounts.medium += 1;
    }

    // 5. Update service volume
    if (this.serviceVolumes[attack.service]) {
      this.serviceVolumes[attack.service] += 0.012;
    } else {
      this.serviceVolumes[attack.service] = 0.012;
    }

    // 6. Update Velocity Trend Chart
    const livePoint = this.velocityTrend[this.velocityTrend.length - 1];
    if (livePoint) {
      livePoint.total += 1;
      if (attack.service === "SSH") {
        livePoint.ssh += 1;
      } else if (attack.service === "HTTP/HTTPS") {
        livePoint.http += 1;
      } else {
        livePoint.other += 1;
      }
    }

    // 7. Update Node Fleet Grid
    if (this.nodeStats[attack.targetNode]) {
      const node = this.nodeStats[attack.targetNode];
      node.eventsCount += 1;
      node.volumeGb = Number((node.volumeGb + 0.012).toFixed(2));
      node.lastHitTime = Date.now();
    }

    // 8. Update Country Origins Chart
    const matchedCountry = this.countryStats.find(
      (c) => c.code === attack.countryCode || c.name === attack.country
    );
    if (matchedCountry) {
      matchedCountry.ips += 1;
    } else {
      const otherCountry = this.countryStats.find((c) => c.code === "OTH");
      if (otherCountry) {
        otherCountry.ips += 1;
      }
    }
    // Recalculate country percentages
    const totalCountryIps = this.countryStats.reduce((sum, c) => sum + c.ips, 0);
    if (totalCountryIps > 0) {
      this.countryStats.forEach((c) => {
        c.percentage = Number(((c.ips / totalCountryIps) * 100).toFixed(1));
      });
    }

    // 9. Update Top Targeted Exploits
    const matchedExploit = this.exploitStats.find(
      (e) =>
        e.cve === attack.cveOrType ||
        attack.pattern.toLowerCase().includes(e.cve.toLowerCase()) ||
        attack.cveOrType.toLowerCase().includes(e.name.toLowerCase()) ||
        e.tag === attack.service
    );
    if (matchedExploit) {
      matchedExploit.hitsCount += 1;
    }

    // 10. Prepend to alerts list
    this.recentAlerts.unshift(attack);
    if (this.recentAlerts.length > 50) {
      this.recentAlerts.pop();
    }

    // 11. Update Threat Intelligence Data
    // A. Actor
    const actorItem = this.threatIntel.actors.find((a) => a.name === randomPreset.actor);
    if (actorItem) {
      actorItem.count += 1;
    }
    const totalActorHits = this.threatIntel.actors.reduce((sum, a) => sum + a.count, 0);
    if (totalActorHits > 0) {
      this.threatIntel.actors.forEach((a) => {
        a.percentage = Math.round((a.count / totalActorHits) * 100);
      });
    }

    // B. TTPs
    const ttpItem = this.threatIntel.ttps.find((t) => t.code === randomPreset.ttpCode);
    if (ttpItem) {
      ttpItem.count += 1;
    }
    const totalTtpHits = this.threatIntel.ttps.reduce((sum, t) => sum + t.count, 0);
    if (totalTtpHits > 0) {
      this.threatIntel.ttps.forEach((t) => {
        t.percentage = Math.round((t.count / totalTtpHits) * 100);
      });
    }

    // C. Malware Families
    const malItem = this.threatIntel.malwareFamilies.find((m) => m.name === randomPreset.malware);
    if (malItem) {
      malItem.count += 1;
    }
    const totalMalHits = this.threatIntel.malwareFamilies.reduce((sum, m) => sum + m.count, 0);
    if (totalMalHits > 0) {
      this.threatIntel.malwareFamilies.forEach((m) => {
        m.percentage = Math.round((m.count / totalMalHits) * 100);
      });
    }

    // D. Attack Timeline (Oct 30 / today)
    const todayTimeline =
      this.threatIntel.attackTimeline[this.threatIntel.attackTimeline.length - 1];
    if (todayTimeline) {
      todayTimeline[randomPreset.category] += 1;
    }

    // E. Country attacks & Top 5 Threat Countries
    const countryCodeUpper = attack.countryCode.toUpperCase();
    this.threatIntel.countryAttacks[countryCodeUpper] =
      (this.threatIntel.countryAttacks[countryCodeUpper] || 0) + 1;
    const countryNames: Record<string, string> = {
      US: "United States",
      CN: "China",
      DE: "Germany",
      IN: "India",
      RU: "Russia",
      BR: "Brazil",
      ID: "Indonesia",
      NL: "Netherlands",
      SG: "Singapore",
    };
    const totalCountryAttacks = Object.values(this.threatIntel.countryAttacks).reduce(
      (sum, v) => sum + v,
      0
    );
    const sortedCountries = Object.entries(this.threatIntel.countryAttacks)
      .map(([code, count]) => ({
        code,
        name: countryNames[code] || code,
        attacks: count,
        percentage: totalCountryAttacks > 0 ? Math.round((count / totalCountryAttacks) * 100) : 0,
      }))
      .sort((a, b) => b.attacks - a.attacks);
    this.threatIntel.topThreatCountries = sortedCountries.slice(0, 5);

    // F. Recent Intel Alert
    const intelSeverity: "HIGH" | "MEDIUM" | "INFO" =
      attack.severity === "CRITICAL" ? "HIGH" : attack.severity === "HIGH" ? "HIGH" : "MEDIUM";
    this.threatIntel.recentIntelAlerts.unshift({
      id: `intel-${this.hitCount}`,
      severity: intelSeverity,
      title: `${attack.service}: ${attack.pattern.slice(0, 36)}...`,
      description: `Active payload observed from ${attack.sourceIp} (${attack.country}) directed at node ${attack.targetNode}.`,
      timestamp: "Just now",
    });
    if (this.threatIntel.recentIntelAlerts.length > 8) {
      this.threatIntel.recentIntelAlerts.pop();
    }

    // G. IOCs
    const existingIpIoc = this.threatIntel.iocs.find(
      (ioc) => ioc.type === "ip" && ioc.value === attack.sourceIp
    );
    if (existingIpIoc) {
      existingIpIoc.attempts += 1;
      existingIpIoc.lastSeen = timeStr;
    } else {
      this.threatIntel.iocs.unshift({
        id: `ioc-ip-${this.hitCount}`,
        type: "ip",
        value: attack.sourceIp,
        country: attack.country,
        countryCode: attack.countryCode,
        lastSeen: timeStr,
        attempts: 1,
      });
    }

    if (
      randomPreset.c2Domain &&
      !this.threatIntel.iocs.some(
        (ioc) => ioc.type === "domain" && ioc.value === randomPreset.c2Domain
      )
    ) {
      this.threatIntel.iocs.unshift({
        id: `ioc-dom-${this.hitCount}`,
        type: "domain",
        value: randomPreset.c2Domain,
        country: attack.country,
        countryCode: attack.countryCode,
        lastSeen: timeStr,
        attempts: 1,
      });
    }

    if (
      randomPreset.hash &&
      !this.threatIntel.iocs.some((ioc) => ioc.type === "hash" && ioc.value === randomPreset.hash)
    ) {
      this.threatIntel.iocs.unshift({
        id: `ioc-hash-${this.hitCount}`,
        type: "hash",
        value: randomPreset.hash,
        country: "Worldwide",
        countryCode: "WW",
        lastSeen: timeStr,
        attempts: 1,
      });
    }

    if (this.threatIntel.iocs.length > 30) {
      this.threatIntel.iocs.pop();
    }

    // H. Dynamic Counts
    this.threatIntel.activeActorsCount = this.threatIntel.actors.filter((a) => a.count > 0).length;
    this.threatIntel.maliciousIpsCount = this.baseUniqueCount + this.uniqueIps.size;
    this.threatIntel.malwareFamiliesCount = this.threatIntel.malwareFamilies.filter(
      (m) => m.count > 0
    ).length;
    this.threatIntel.ttpsObservedCount = this.threatIntel.ttps.filter((t) => t.count > 0).length;

    // 12. Update Dynamic Reports
    if (this.hitCount === 1) {
      this.reports.recentReports.unshift({
        id: `rep-${this.hitCount}`,
        title: "Real-time Honeypot Telemetry Brief",
        description: "Initial session baseline and telemetry ingestion brief.",
        category: "Threat Intelligence",
        generated: timeStr,
        size: `${Math.max(1, Math.round(this.totalDataGb * 1024))} MB`,
        format: "PDF",
      });
    } else if (this.hitCount === 3) {
      this.reports.recentReports.unshift({
        id: `rep-${this.hitCount}`,
        title: "Service Exploitation & Port Analysis",
        description: `Analysis across targeted services (${Object.keys(this.serviceHits)
          .filter((k) => this.serviceHits[k] > 0)
          .join(", ")}).`,
        category: "Service Analysis",
        generated: timeStr,
        size: `${Math.max(1, Math.round(this.totalDataGb * 800))} MB`,
        format: "PDF",
      });
    } else if (this.hitCount === 5) {
      this.reports.recentReports.unshift({
        id: `rep-${this.hitCount}`,
        title: "Malware Family Intercepts & Botnet Signatures",
        description: `Payload detection report covering ${this.threatIntel.malwareFamiliesCount} identified active strains.`,
        category: "Malware Analysis",
        generated: timeStr,
        size: `${Math.max(1, Math.round(this.totalDataGb * 650))} MB`,
        format: "PDF",
      });
    } else if (this.hitCount === 8) {
      this.reports.recentReports.unshift({
        id: `rep-${this.hitCount}`,
        title: "CVE Exploitation & Ingress Matrix",
        description: "Vulnerability analysis from honeypot probe patterns.",
        category: "Vulnerability",
        generated: timeStr,
        size: `${Math.max(1, Math.round(this.totalDataGb * 450))} MB`,
        format: "CSV",
      });
    } else if (this.hitCount === 10 || this.hitCount % 10 === 0) {
      this.reports.recentReports.unshift({
        id: `rep-${this.hitCount}`,
        title: `Comprehensive Threat Landscape (${this.hitCount} Attacks Ingested)`,
        description: "Complete geo-attribution, MITRE TTPs classification, and IOC digest.",
        category: "Attack Trend",
        generated: timeStr,
        size: `${Number(this.totalDataGb.toFixed(2))} GB`,
        format: "JSON",
      });
    }

    if (this.reports.recentReports.length > 15) {
      this.reports.recentReports.pop();
    }

    this.reports.totalReportsCount = this.reports.recentReports.length;

    // Update categories based on actual recentReports
    const catMap: Record<string, number> = {
      "Threat Intelligence": 0,
      "Attack Trend": 0,
      "Service Analysis": 0,
      "Malware Analysis": 0,
      Vulnerability: 0,
      Other: 0,
    };
    this.reports.recentReports.forEach((r) => {
      catMap[r.category] = (catMap[r.category] || 0) + 1;
    });
    const totalRep = this.reports.recentReports.length;
    this.reports.categories.forEach((cat) => {
      cat.count = catMap[cat.name] || 0;
      cat.percentage = totalRep > 0 ? Math.round((cat.count / totalRep) * 100) : 0;
    });

    // Update report trends (today: Oct 30)
    if (this.reports.reportTrends.length > 0) {
      this.reports.reportTrends[this.reports.reportTrends.length - 1].count =
        this.reports.totalReportsCount;
    }

    return attack;
  }

  public addBatch(count: number): TelemetryAttack[] {
    const attacks: TelemetryAttack[] = [];
    for (let i = 0; i < count; i++) {
      attacks.push(this.addAttack());
    }
    return attacks;
  }

  public reset(): void {
    this.totalEvents = 0;
    this.uniqueIps.clear();
    this.uniqueCountries.clear();
    this.baseUniqueCount = 0;
    this.totalDataGb = 0.0;
    this.hitCount = 0;
    this.lastHitTime = null;
    this.lastHitNode = null;
    this.lastHitCountry = null;
    this.lastHitSeverity = null;
    this.recentAlerts = [];
    this.severityCounts = {
      critical: 0,
      high: 0,
      medium: 0,
      low: 0,
    };
    this.sessionSeverityCounts = {
      critical: 0,
      high: 0,
      medium: 0,
      low: 0,
    };
    this.serviceHits = {
      "Web (HTTP/HTTPS)": 0,
      SSH: 0,
      "HTTP/HTTPS": 0,
      RDP: 0,
      FTP: 0,
      Telnet: 0,
      MySQL: 0,
      Other: 0,
    };
    this.targetedPortHits = {
      "SSH (22)": 0,
      "HTTP (80)": 0,
      "HTTPS (443)": 0,
      "RDP (3389)": 0,
      "FTP (21)": 0,
      "Telnet (23)": 0,
      "Other (Various)": 0,
    };
    this.dailyTrend = [
      { date: "2024-10-24", label: "Oct 24", attacks: 0 },
      { date: "2024-10-25", label: "Oct 25", attacks: 0 },
      { date: "2024-10-26", label: "Oct 26", attacks: 0 },
      { date: "2024-10-27", label: "Oct 27", attacks: 0 },
      { date: "2024-10-28", label: "Oct 28", attacks: 0 },
      { date: "2024-10-29", label: "Oct 29", attacks: 0 },
      { date: "2024-10-30", label: "Oct 30", attacks: 0 },
    ];
    this.serviceTrend7Days = [
      { date: "Oct 24", label: "Oct 24", ssh: 0, http: 0, rdp: 0, ftp: 0, telnet: 0, other: 0 },
      { date: "Oct 25", label: "Oct 25", ssh: 0, http: 0, rdp: 0, ftp: 0, telnet: 0, other: 0 },
      { date: "Oct 26", label: "Oct 26", ssh: 0, http: 0, rdp: 0, ftp: 0, telnet: 0, other: 0 },
      { date: "Oct 27", label: "Oct 27", ssh: 0, http: 0, rdp: 0, ftp: 0, telnet: 0, other: 0 },
      { date: "Oct 28", label: "Oct 28", ssh: 0, http: 0, rdp: 0, ftp: 0, telnet: 0, other: 0 },
      { date: "Oct 29", label: "Oct 29", ssh: 0, http: 0, rdp: 0, ftp: 0, telnet: 0, other: 0 },
      { date: "Oct 30", label: "Oct 30", ssh: 0, http: 0, rdp: 0, ftp: 0, telnet: 0, other: 0 },
    ];
    this.continentHits = {
      na: 0,
      sa: 0,
      eu: 0,
      af: 0,
      as: 0,
      oc: 0,
    };
    this.serviceVolumes = {
      SSH: 0,
      "HTTP/HTTPS": 0,
      RDP: 0,
      Telnet: 0,
      FTP: 0,
      MySQL: 0,
    };
    this.velocityTrend = JSON.parse(JSON.stringify(DEFAULT_VELOCITY_TREND));
    this.nodeStats = JSON.parse(JSON.stringify(DEFAULT_NODE_STATS));
    this.countryStats = JSON.parse(JSON.stringify(DEFAULT_COUNTRY_STATS));
    this.exploitStats = JSON.parse(JSON.stringify(DEFAULT_EXPLOIT_STATS));
    this.threatIntel = JSON.parse(JSON.stringify(DEFAULT_THREAT_INTEL));
    this.reports = JSON.parse(JSON.stringify(DEFAULT_REPORTS));
  }

  public recordReportDownload(): number {
    this.reports.downloadsCount += 1;
    return this.reports.downloadsCount;
  }
}

// Preserve store across Next.js dev server reloads
const globalForTelemetry = globalThis as unknown as {
  __telemetryStore?: TelemetryStore;
};

export const telemetryStore = globalForTelemetry.__telemetryStore ?? new TelemetryStore();

if (process.env.NODE_ENV !== "production") {
  globalForTelemetry.__telemetryStore = telemetryStore;
}
