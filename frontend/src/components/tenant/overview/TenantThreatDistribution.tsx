"use client";

import React, { useState } from "react";
import { ShieldAlert, Bug } from "lucide-react";

interface ThreatCategory {
  id: string;
  name: string;
  count: string;
  percentage: number;
  color: string;
}

const SEVERITIES: ThreatCategory[] = [
  { id: "critical", name: "Critical", count: "577K", percentage: 12, color: "#f43f5e" }, // Rose-500
  { id: "high", name: "High", count: "1.83M", percentage: 38, color: "#f97316" }, // Orange-500
  { id: "medium", name: "Medium", count: "1.68M", percentage: 35, color: "#eab308" }, // Amber-500
  { id: "low", name: "Low", count: "721K", percentage: 15, color: "#38bdf8" }, // Sky-400
];

const TOP_EXPLOITS = [
  { cve: "CVE-2024-6387", name: "regreSSHion OpenSSH RCE", hits: "84.2K", tag: "SSH" },
  { cve: "Mirai v2 Botnet", name: "Default Credential Spray", hits: "91.2K", tag: "Telnet" },
  { cve: "CVE-2023-46604", name: "ActiveMQ Deserialization", hits: "52.1K", tag: "HTTP" },
  { cve: "CVE-2021-44228", name: "Log4j JNDI Exploit String", hits: "38.4K", tag: "HTTP" },
];

export const TenantThreatDistribution: React.FC = () => {
  const [activeSev, setActiveSev] = useState<string | null>(null);

  // SVG Donut calculation
  const size = 150;
  const strokeWidth = 18;
  const center = size / 2;
  const radius = center - strokeWidth / 2;
  const circumference = 2 * Math.PI * radius;

  return (
    <div className="rounded-xl border border-zinc-800/80 bg-[#0e1320] p-5 shadow-sm flex flex-col justify-between h-full">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-zinc-800/60">
        <div className="flex items-center gap-2">
          <ShieldAlert className="h-4 w-4 text-rose-400" />
          <h3 className="text-sm font-semibold text-white tracking-tight">
            Threat Severity & Exploits
          </h3>
        </div>
        <span className="text-[10px] font-mono text-zinc-400">4.81M Interceptions</span>
      </div>

      {/* Donut and Legend Row */}
      <div className="my-3 flex flex-col sm:flex-row items-center justify-around gap-4">
        {/* SVG Donut */}
        <div className="relative flex items-center justify-center">
          <svg width={size} height={size} className="transform -rotate-90">
            {SEVERITIES.map((sev, idx) => {
              const strokeDasharray = `${(sev.percentage / 100) * circumference} ${circumference}`;
              const previousPercentages = SEVERITIES.slice(0, idx).reduce(
                (sum, s) => sum + s.percentage,
                0
              );
              const strokeDashoffset = -((previousPercentages / 100) * circumference);

              return (
                <circle
                  key={sev.id}
                  cx={center}
                  cy={center}
                  r={radius}
                  fill="transparent"
                  stroke={sev.color}
                  strokeWidth={activeSev === sev.id ? strokeWidth + 4 : strokeWidth}
                  strokeDasharray={strokeDasharray}
                  strokeDashoffset={strokeDashoffset}
                  className="transition-all duration-200 cursor-pointer"
                  onMouseEnter={() => setActiveSev(sev.id)}
                  onMouseLeave={() => setActiveSev(null)}
                />
              );
            })}
          </svg>

          {/* Center Text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-xs font-mono text-zinc-400 uppercase">Critical</span>
            <span className="text-lg font-bold font-mono text-rose-400">12%</span>
          </div>
        </div>

        {/* Severity Legend */}
        <div className="space-y-2 text-xs w-full sm:w-auto">
          {SEVERITIES.map((sev) => (
            <div
              key={sev.id}
              onMouseEnter={() => setActiveSev(sev.id)}
              onMouseLeave={() => setActiveSev(null)}
              className={`flex items-center justify-between gap-4 p-1 rounded-md transition-colors cursor-pointer ${
                activeSev === sev.id ? "bg-zinc-800/60" : ""
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: sev.color }} />
                <span className="text-zinc-200 font-medium">{sev.name}</span>
              </div>
              <div className="flex items-center gap-2 font-mono">
                <span className="text-zinc-400 text-[11px]">{sev.count}</span>
                <span className="font-semibold text-white w-8 text-right">{sev.percentage}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Top Exploit Signatures */}
      <div className="pt-3 border-t border-zinc-800/60">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-medium text-zinc-400 uppercase font-mono flex items-center gap-1.5">
            <Bug className="h-3 w-3 text-sky-400" /> Top Targeted Exploits
          </span>
          <span className="text-[10px] font-mono text-zinc-500">Hits (30d)</span>
        </div>

        <div className="space-y-1.5">
          {TOP_EXPLOITS.map((exp) => (
            <div
              key={exp.cve}
              className="flex items-center justify-between p-1.5 rounded-lg bg-zinc-900/60 border border-zinc-800/60 text-xs"
            >
              <div className="flex items-center gap-2 min-w-0">
                <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-zinc-800 text-sky-400 shrink-0 font-semibold">
                  {exp.tag}
                </span>
                <span className="text-zinc-200 font-mono text-[11px] font-medium truncate">
                  {exp.cve}
                </span>
                <span className="text-zinc-400 text-[10px] hidden md:inline truncate">
                  · {exp.name}
                </span>
              </div>
              <span className="font-mono text-zinc-300 text-xs font-semibold shrink-0 ml-2">
                {exp.hits}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
