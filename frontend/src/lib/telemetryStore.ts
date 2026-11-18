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

export interface TelemetrySnapshot {
  totalEvents: number;
  uniqueIpsCount: number;
  totalDataGb: number;
  hitCount: number;
  lastHitTime: string | null;
  recentAlerts: TelemetryAttack[];
  severityCounts: {
    critical: number;
    high: number;
    medium: number;
    low: number;
  };
  serviceVolumes: Record<string, number>;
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

const SAMPLE_ATTACK_PRESETS = [
  {
    service: "SSH",
    targetNode: "ssh-01",
    pattern: "CVE-2024-6387 regreSSHion memory corruption probe",
    cveOrType: "regreSSHion",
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
    cveOrType: "Mirai v2",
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
  { name: "India", code: "IN", ipRange: "103.212." },
];

class TelemetryStore {
  private totalEvents = 4812940;
  private uniqueIps = new Set<string>();
  private baseUniqueCount = 68421;
  private totalDataGb = 1820.0;
  private hitCount = 0;
  private lastHitTime: string | null = null;
  private recentAlerts: TelemetryAttack[] = [...DEFAULT_ALERTS];
  private severityCounts = {
    critical: 577000,
    high: 1830000,
    medium: 1680000,
    low: 721000,
  };
  private serviceVolumes: Record<string, number> = {
    SSH: 612.4,
    "HTTP/HTTPS": 458.7,
    RDP: 312.6,
    Telnet: 181.5,
    FTP: 96.8,
    MySQL: 72.4,
  };

  public getSnapshot(): TelemetrySnapshot {
    return {
      totalEvents: this.totalEvents,
      uniqueIpsCount: this.baseUniqueCount + this.uniqueIps.size,
      totalDataGb: Number(this.totalDataGb.toFixed(2)),
      hitCount: this.hitCount,
      lastHitTime: this.lastHitTime,
      recentAlerts: this.recentAlerts.slice(0, 15),
      severityCounts: { ...this.severityCounts },
      serviceVolumes: { ...this.serviceVolumes },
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

    this.uniqueIps.add(attack.sourceIp);

    // Update severity breakdown
    const sevKey = attack.severity.toLowerCase() as "critical" | "high" | "medium" | "low";
    if (this.severityCounts[sevKey] !== undefined) {
      this.severityCounts[sevKey] += 1;
    } else {
      this.severityCounts.medium += 1;
    }

    // Update service volume
    if (this.serviceVolumes[attack.service]) {
      this.serviceVolumes[attack.service] += 0.012;
    }

    // Prepend to alerts list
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
    this.recentAlerts = [...DEFAULT_ALERTS];
    this.severityCounts = {
      critical: 577000,
      high: 1830000,
      medium: 1680000,
      low: 721000,
    };
    this.serviceVolumes = {
      SSH: 612.4,
      "HTTP/HTTPS": 458.7,
      RDP: 312.6,
      Telnet: 181.5,
      FTP: 96.8,
      MySQL: 72.4,
    };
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
