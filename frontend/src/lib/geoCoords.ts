import { projectGeoToMap } from "../data/worldMapDots";
import { TelemetryAttack } from "./telemetryStore";

export interface GeoPoint {
  x: number;
  y: number;
  label: string;
}

export interface SensorLocation extends GeoPoint {
  nodeId: string;
  service: string;
  country: string;
  labelAlign?: "left" | "right" | "bottom";
}

export const HONEYPOT_SENSOR_LOCATIONS: Record<string, SensorLocation> = {
  "web-01": {
    nodeId: "web-01",
    service: "HTTP/HTTPS",
    country: "United States",
    label: "New York",
    labelAlign: "left",
    ...projectGeoToMap(40.7128, -74.006),
  },
  "mysql-01": {
    nodeId: "mysql-01",
    service: "MySQL",
    country: "United Kingdom",
    label: "London",
    labelAlign: "left",
    ...projectGeoToMap(51.5074, -0.1278),
  },
  "rdp-01": {
    nodeId: "rdp-01",
    service: "RDP",
    country: "Germany",
    label: "Frankfurt",
    labelAlign: "right",
    ...projectGeoToMap(50.1109, 8.6821),
  },
  "ssh-01": {
    nodeId: "ssh-01",
    service: "SSH",
    country: "Singapore",
    label: "Singapore",
    labelAlign: "bottom",
    ...projectGeoToMap(1.3521, 103.8198),
  },
  "ftp-01": {
    nodeId: "ftp-01",
    service: "FTP",
    country: "Japan",
    label: "Tokyo",
    labelAlign: "right",
    ...projectGeoToMap(35.6762, 139.6503),
  },
  "telnet-01": {
    nodeId: "telnet-01",
    service: "Telnet",
    country: "Brazil",
    label: "São Paulo",
    labelAlign: "right",
    ...projectGeoToMap(-23.5505, -46.6333),
  },
};

export const COUNTRY_GEO_COORDS: Record<string, GeoPoint> = {
  China: { label: "China", ...projectGeoToMap(31.2304, 121.4737) },
  Russia: { label: "Russia", ...projectGeoToMap(55.7558, 37.6173) },
  "United States": { label: "San Jose", ...projectGeoToMap(37.3382, -121.8863) },
  Germany: { label: "Berlin", ...projectGeoToMap(52.52, 13.405) },
  India: { label: "Mumbai", ...projectGeoToMap(19.076, 72.8777) },
  Netherlands: { label: "Amsterdam", ...projectGeoToMap(52.3676, 4.9041) },
  Brazil: { label: "Rio de Janeiro", ...projectGeoToMap(-22.9068, -43.1729) },
  Indonesia: { label: "Jakarta", ...projectGeoToMap(-6.2088, 106.8456) },
  Singapore: { label: "Jurong", ...projectGeoToMap(1.3329, 103.7436) },
  France: { label: "Paris", ...projectGeoToMap(48.8566, 2.3522) },
  "United Kingdom": { label: "Manchester", ...projectGeoToMap(53.4808, -2.2426) },
  Japan: { label: "Osaka", ...projectGeoToMap(34.6937, 135.5023) },
  Vietnam: { label: "Hanoi", ...projectGeoToMap(21.0285, 105.8542) },
  Iran: { label: "Tehran", ...projectGeoToMap(35.6892, 51.389) },
};

export function getOriginGeo(countryName: string): GeoPoint {
  return (
    COUNTRY_GEO_COORDS[countryName] || {
      label: countryName || "Unknown",
      ...projectGeoToMap(25, 15),
    }
  );
}

export function getSensorGeo(targetNode: string): SensorLocation {
  return HONEYPOT_SENSOR_LOCATIONS[targetNode] || HONEYPOT_SENSOR_LOCATIONS["ssh-01"];
}

export function buildCurvedArcPath(x1: number, y1: number, x2: number, y2: number): string {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const dist = Math.hypot(dx, dy);
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  // Lift control point upward proportionally to travel distance
  const lift = Math.min(130, Math.max(24, dist * 0.28));
  const cx = mx;
  const cy = Math.max(18, my - lift);
  return `M ${x1} ${y1} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${x2} ${y2}`;
}

export interface BusiestServiceItem {
  name: string;
  count: number;
  color: string;
}

const BUSIEST_DOT_COLORS = ["#10b981", "#f43f5e", "#3b82f6"];

export function getBusiestServices(serviceHits?: Record<string, number>): BusiestServiceItem[] {
  const entries = [
    { name: "SSH", count: serviceHits?.["SSH"] || 0 },
    {
      name: "HTTP/HTTPS",
      count: serviceHits?.["HTTP/HTTPS"] || serviceHits?.["Web (HTTP/HTTPS)"] || 0,
    },
    { name: "RDP", count: serviceHits?.["RDP"] || 0 },
    { name: "Telnet", count: serviceHits?.["Telnet"] || 0 },
    { name: "MySQL", count: serviceHits?.["MySQL"] || 0 },
    { name: "FTP", count: serviceHits?.["FTP"] || 0 },
  ];

  const sorted = [...entries].sort((a, b) => b.count - a.count).slice(0, 3);
  return sorted.map((item, idx) => ({
    ...item,
    color: BUSIEST_DOT_COLORS[idx % BUSIEST_DOT_COLORS.length],
  }));
}

export function matchesProtocolFilter(
  attack: TelemetryAttack,
  protocolFilter?: string | null
): boolean {
  if (!protocolFilter) return true;
  const s = (attack.service || "").toLowerCase();
  const f = protocolFilter.toLowerCase();
  if (f === "web") return s.includes("http") || s.includes("web");
  if (f === "other") {
    return (
      !s.includes("http") &&
      !s.includes("web") &&
      !s.includes("ssh") &&
      !s.includes("rdp") &&
      !s.includes("ftp") &&
      !s.includes("telnet")
    );
  }
  return s.includes(f);
}
