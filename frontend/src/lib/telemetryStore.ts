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
  serviceVolumes: Record<string, number>;
  velocityTrend: VelocityTrendPoint[];
  nodeStats: Record<string, NodeStat>;
  countryStats: CountryOriginStat[];
  exploitStats: ExploitStat[];
}

const DEFAULT_ALERTS: TelemetryAttack[] = [
  {
    id: "ALT-9041",
    time: "05:12:44 UTC",
    timestamp: Date.now() - 3600000,
    severity: "CRITICAL",
    targetNode: "ssh-01",
    sourceIp: "185.220.101.23",
    country: "Germany",
    countryCode: "DE",
    service: "SSH",
    pattern: "CVE-2024-6387 RCE Exploit Payload String",
    cveOrType: "regreSSHion",
  },
  {
    id: "ALT-9039",
    time: "04:37:19 UTC",
    timestamp: Date.now() - 7200000,
    severity: "HIGH",
    targetNode: "web-01",
    sourceIp: "154.12.87.66",
    country: "China",
    countryCode: "CN",
    service: "HTTP/HTTPS",
    pattern: "Web Shell Multipart Upload (/cmd.php)",
    cveOrType: "Trojan Ingress",
  },
  {
    id: "ALT-9034",
    time: "03:21:05 UTC",
    timestamp: Date.now() - 10800000,
    severity: "CRITICAL",
    targetNode: "rdp-01",
    sourceIp: "103.45.67.12",
    country: "Russia",
    countryCode: "RU",
    service: "RDP",
    pattern: "BlueKeep Handshake & Credential Spray",
    cveOrType: "CVE-2019-0708",
  },
  {
    id: "ALT-9028",
    time: "02:56:40 UTC",
    timestamp: Date.now() - 14400000,
    severity: "HIGH",
    targetNode: "telnet-01",
    sourceIp: "78.21.34.56",
    country: "Brazil",
    countryCode: "BR",
    service: "Telnet",
    pattern: "Mirai Botnet Binary Delivery via TFTP",
    cveOrType: "Mirai Variant",
  },
  {
    id: "ALT-9021",
    time: "01:48:12 UTC",
    timestamp: Date.now() - 18000000,
    severity: "WARNING",
    targetNode: "ftp-01",
    sourceIp: "192.168.1.100",
    country: "United States",
    countryCode: "US",
    service: "FTP",
    pattern: "Anonymous Login Buffer Overflow Probe",
    cveOrType: "Reconnaissance",
  },
];

const DEFAULT_VELOCITY_TREND: VelocityTrendPoint[] = [
  { date: "Oct 1", total: 42, ssh: 22, http: 14, other: 6 },
  { date: "Oct 4", total: 68, ssh: 35, http: 22, other: 11 },
  { date: "Oct 7", total: 95, ssh: 48, http: 32, other: 15 },
  { date: "Oct 10", total: 84, ssh: 42, http: 28, other: 14 },
  { date: "Oct 13", total: 118, ssh: 60, http: 38, other: 20 },
  { date: "Oct 16", total: 142, ssh: 74, http: 46, other: 22 },
  { date: "Oct 19", total: 125, ssh: 64, http: 41, other: 20 },
  { date: "Oct 22", total: 175, ssh: 92, http: 55, other: 28 },
  { date: "Oct 24", total: 248, ssh: 130, http: 82, other: 36 },
  { date: "Oct 27", total: 195, ssh: 104, http: 62, other: 29 },
  { date: "Live Now", total: 215, ssh: 112, http: 70, other: 33, isLive: true },
];

const DEFAULT_COUNTRY_STATS: CountryOriginStat[] = [
  { name: "China", code: "CN", ips: 24190, percentage: 35.4, color: "#f43f5e" },
  { name: "Russia", code: "RU", ips: 16420, percentage: 24.0, color: "#f97316" },
  { name: "United States", code: "US", ips: 11280, percentage: 16.5, color: "#38bdf8" },
  { name: "Netherlands", code: "NL", ips: 6840, percentage: 10.0, color: "#34d399" },
  { name: "Brazil", code: "BR", ips: 5470, percentage: 8.0, color: "#a78bfa" },
  { name: "Other (137 countries)", code: "OTH", ips: 4221, percentage: 6.1, color: "#64748b" },
];

const DEFAULT_NODE_STATS: Record<string, NodeStat> = {
  "ssh-01": {
    id: "node-1",
    name: "ssh-01",
    service: "SSH",
    port: "Port 22",
    type: "Low Interaction",
    location: "Singapore",
    uptime: "99.98%",
    volumeGb: 278.4,
    eventsCount: 1420000,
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
    volumeGb: 212.7,
    eventsCount: 1180000,
    status: "Online",
  },
  "rdp-01": {
    id: "node-3",
    name: "rdp-01",
    service: "RDP",
    port: "Port 3389",
    type: "Med Interaction",
    location: "Germany",
    uptime: "99.90%",
    volumeGb: 186.5,
    eventsCount: 820000,
    status: "Online",
  },
  "telnet-01": {
    id: "node-4",
    name: "telnet-01",
    service: "Telnet",
    port: "Port 23",
    type: "Low Interaction",
    location: "Brazil",
    uptime: "99.70%",
    volumeGb: 102.3,
    eventsCount: 480000,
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
    volumeGb: 67.8,
    eventsCount: 250000,
    status: "Online",
  },
  "mysql-01": {
    id: "node-6",
    name: "mysql-01",
    service: "MySQL",
    port: "Port 3306",
    type: "Low Interaction",
    location: "United Kingdom",
    uptime: "99.95%",
    volumeGb: 56.3,
    eventsCount: 190000,
    status: "Online",
  },
};

const DEFAULT_EXPLOIT_STATS: ExploitStat[] = [
  { cve: "CVE-2024-6387", name: "regreSSHion OpenSSH RCE", hitsCount: 84200, tag: "SSH" },
  { cve: "Mirai v2 Botnet", name: "Default Credential Spray", hitsCount: 91200, tag: "Telnet" },
  { cve: "CVE-2023-46604", name: "ActiveMQ Deserialization", hitsCount: 52100, tag: "HTTP" },
  { cve: "CVE-2021-44228", name: "Log4j JNDI Exploit String", hitsCount: 38400, tag: "HTTP" },
];

const SAMPLE_ATTACK_PRESETS = [
  {
    service: "SSH",
    targetNode: "ssh-01",
    pattern: "CVE-2024-6387 regreSSHion memory corruption probe",
    cveOrType: "CVE-2024-6387",
    severity: "CRITICAL" as const,
  },
  {
    service: "HTTP/HTTPS",
    targetNode: "web-01",
    pattern: "Log4Shell JNDI injection string ${jndi:ldap://...}",
    cveOrType: "CVE-2021-44228",
    severity: "CRITICAL" as const,
  },
  {
    service: "RDP",
    targetNode: "rdp-01",
    pattern: "CredSSP brute force credential spraying",
    cveOrType: "Brute Force",
    severity: "HIGH" as const,
  },
  {
    service: "Telnet",
    targetNode: "telnet-01",
    pattern: "Mirai Botnet default login attempt (admin:admin)",
    cveOrType: "Mirai v2 Botnet",
    severity: "HIGH" as const,
  },
  {
    service: "MySQL",
    targetNode: "mysql-01",
    pattern: "SQL injection union select authentication bypass",
    cveOrType: "SQL Injection",
    severity: "WARNING" as const,
  },
  {
    service: "FTP",
    targetNode: "ftp-01",
    pattern: "SITE EXEC command execution buffer test",
    cveOrType: "CVE-2023-3824",
    severity: "WARNING" as const,
  },
];

const SAMPLE_COUNTRIES = [
  { name: "China", code: "CN", ipRange: "114.119." },
  { name: "Russia", code: "RU", ipRange: "185.220." },
  { name: "United States", code: "US", ipRange: "198.51." },
  { name: "Netherlands", code: "NL", ipRange: "45.146." },
  { name: "Brazil", code: "BR", ipRange: "177.129." },
  { name: "Germany", code: "DE", ipRange: "194.36." },
  { name: "Singapore", code: "SG", ipRange: "103.116." },
  { name: "Indonesia", code: "ID", ipRange: "103.247." },
];

class TelemetryStore {
  private totalEvents = 4812940;
  private uniqueIps = new Set<string>();
  private baseUniqueCount = 68421;
  private totalDataGb = 1820.0;
  private hitCount = 0;
  private lastHitTime: string | null = null;
  private lastHitNode: string | null = null;
  private lastHitCountry: string | null = null;
  private lastHitSeverity: string | null = null;
  private recentAlerts: TelemetryAttack[] = [...DEFAULT_ALERTS];
  private severityCounts = {
    critical: 577000,
    high: 1830000,
    medium: 1680000,
    low: 721000,
  };
  private sessionSeverityCounts = {
    critical: 0,
    high: 0,
    medium: 0,
    low: 0,
  };
  private serviceVolumes: Record<string, number> = {
    SSH: 612.4,
    "HTTP/HTTPS": 458.7,
    RDP: 312.6,
    Telnet: 181.5,
    FTP: 96.8,
    MySQL: 72.4,
  };
  private velocityTrend: VelocityTrendPoint[] = JSON.parse(JSON.stringify(DEFAULT_VELOCITY_TREND));
  private nodeStats: Record<string, NodeStat> = JSON.parse(JSON.stringify(DEFAULT_NODE_STATS));
  private countryStats: CountryOriginStat[] = JSON.parse(JSON.stringify(DEFAULT_COUNTRY_STATS));
  private exploitStats: ExploitStat[] = JSON.parse(JSON.stringify(DEFAULT_EXPLOIT_STATS));

  public getSnapshot(): TelemetrySnapshot {
    return {
      totalEvents: this.totalEvents,
      uniqueIpsCount: this.baseUniqueCount + this.uniqueIps.size,
      totalDataGb: Number(this.totalDataGb.toFixed(2)),
      hitCount: this.hitCount,
      lastHitTime: this.lastHitTime,
      lastHitNode: this.lastHitNode,
      lastHitCountry: this.lastHitCountry,
      lastHitSeverity: this.lastHitSeverity,
      recentAlerts: this.recentAlerts.slice(0, 15),
      severityCounts: { ...this.severityCounts },
      sessionSeverityCounts: { ...this.sessionSeverityCounts },
      serviceVolumes: { ...this.serviceVolumes },
      velocityTrend: JSON.parse(JSON.stringify(this.velocityTrend)),
      nodeStats: JSON.parse(JSON.stringify(this.nodeStats)),
      countryStats: JSON.parse(JSON.stringify(this.countryStats)),
      exploitStats: JSON.parse(JSON.stringify(this.exploitStats)),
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

    // 1. Update severity breakdown
    const sevKey = attack.severity.toLowerCase() as "critical" | "high" | "medium" | "low";
    if (this.severityCounts[sevKey] !== undefined) {
      this.severityCounts[sevKey] += 1;
      this.sessionSeverityCounts[sevKey] += 1;
    } else {
      this.severityCounts.medium += 1;
      this.sessionSeverityCounts.medium += 1;
    }

    // 2. Update service volume
    if (this.serviceVolumes[attack.service]) {
      this.serviceVolumes[attack.service] += 0.012;
    }

    // 3. Update Velocity Trend Chart (line chart lifts upwards noticeably)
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

    // 4. Update Node Fleet Grid
    if (this.nodeStats[attack.targetNode]) {
      const node = this.nodeStats[attack.targetNode];
      node.eventsCount += 1;
      node.volumeGb = Number((node.volumeGb + 0.012).toFixed(2));
      node.lastHitTime = Date.now();
    }

    // 5. Update Country Origins Chart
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
    this.countryStats.forEach((c) => {
      c.percentage = Number(((c.ips / totalCountryIps) * 100).toFixed(1));
    });

    // 6. Update Top Targeted Exploits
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

    // 7. Prepend to alerts list
    this.recentAlerts.unshift(attack);
    if (this.recentAlerts.length > 50) {
      this.recentAlerts.pop();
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
    this.totalEvents = 4812940;
    this.uniqueIps.clear();
    this.totalDataGb = 1820.0;
    this.hitCount = 0;
    this.lastHitTime = null;
    this.lastHitNode = null;
    this.lastHitCountry = null;
    this.lastHitSeverity = null;
    this.recentAlerts = [...DEFAULT_ALERTS];
    this.severityCounts = {
      critical: 577000,
      high: 1830000,
      medium: 1680000,
      low: 721000,
    };
    this.sessionSeverityCounts = {
      critical: 0,
      high: 0,
      medium: 0,
      low: 0,
    };
    this.serviceVolumes = {
      SSH: 612.4,
      "HTTP/HTTPS": 458.7,
      RDP: 312.6,
      Telnet: 181.5,
      FTP: 96.8,
      MySQL: 72.4,
    };
    this.velocityTrend = JSON.parse(JSON.stringify(DEFAULT_VELOCITY_TREND));
    this.nodeStats = JSON.parse(JSON.stringify(DEFAULT_NODE_STATS));
    this.countryStats = JSON.parse(JSON.stringify(DEFAULT_COUNTRY_STATS));
    this.exploitStats = JSON.parse(JSON.stringify(DEFAULT_EXPLOIT_STATS));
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
