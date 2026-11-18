"use client";

import React, { useState } from "react";
import { ShieldAlert, Bug } from "lucide-react";
import { useTelemetry } from "@/context/TelemetryContext";

interface ThreatCategory {
  id: string;
  name: string;
  count: string;
  percentage: number;
  color: string;
}

const TOP_EXPLOITS = [
  { cve: "CVE-2024-6387", name: "regreSSHion OpenSSH RCE", hits: "84.2K", tag: "SSH" },
  { cve: "Mirai v2 Botnet", name: "Default Credential Spray", hits: "91.2K", tag: "Telnet" },
  { cve: "CVE-2023-46604", name: "ActiveMQ Deserialization", hits: "52.1K", tag: "HTTP" },
  { cve: "CVE-2021-44228", name: "Log4j JNDI Exploit String", hits: "38.4K", tag: "HTTP" },
];

export const TenantThreatDistribution: React.FC = () => {
  const { snapshot } = useTelemetry();
  const [activeSev, setActiveSev] = useState<string | null>(null);

  // SVG Donut calculation with precision trigonometric path arcs
  const size = 160;
  const center = size / 2;
  const radius = 68;
  const innerRadius = 46;

  const counts = snapshot?.severityCounts || {
    critical: 577000,
    high: 1830000,
    medium: 1680000,
    low: 721000,
  };
  const total = counts.critical + counts.high + counts.medium + counts.low;

  const formatCount = (n: number) => {
    if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(2)}M`;
    if (n >= 1_000) return `${(n / 1_000).toFixed(0)}K`;
    return n.toString();
  };

  const critPct = Math.round((counts.critical / total) * 100);
  const highPct = Math.round((counts.high / total) * 100);
  const medPct = Math.round((counts.medium / total) * 100);
  const lowPct = Math.max(0, 100 - (critPct + highPct + medPct));

  const severities: ThreatCategory[] = [
    {
      id: "critical",
      name: "Critical",
      count: formatCount(counts.critical),
      percentage: critPct,
      color: "#f43f5e",
    },
    {
      id: "high",
      name: "High",
      count: formatCount(counts.high),
      percentage: highPct,
      color: "#f97316",
    },
    {
      id: "medium",
      name: "Medium",
      count: formatCount(counts.medium),
      percentage: medPct,
      color: "#eab308",
    },
    {
      id: "low",
      name: "Low",
      count: formatCount(counts.low),
      percentage: lowPct,
      color: "#38bdf8",
    },
  ];

  const slices = severities.map((item, idx) => {
    const prevPercentageSum = severities
      .slice(0, idx)
      .reduce((sum, prev) => sum + prev.percentage, 0);
    const startAngle = -90 + (prevPercentageSum / 100) * 360;
    const sliceAngle = (item.percentage / 100) * 360;
    const endAngle = startAngle + sliceAngle;

    const startRad = (startAngle * Math.PI) / 180;
    const endRad = (endAngle * Math.PI) / 180;

    const x1 = center + radius * Math.cos(startRad);
    const y1 = center + radius * Math.sin(startRad);
    const x2 = center + radius * Math.cos(endRad);
    const y2 = center + radius * Math.sin(endRad);

    const ix1 = center + innerRadius * Math.cos(endRad);
    const iy1 = center + innerRadius * Math.sin(endRad);
    const ix2 = center + innerRadius * Math.cos(startRad);
    const iy2 = center + innerRadius * Math.sin(startRad);

    const largeArc = sliceAngle > 180 ? 1 : 0;

    const pathD = `M ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2} L ${ix1} ${iy1} A ${innerRadius} ${innerRadius} 0 ${largeArc} 0 ${ix2} ${iy2} Z`;

    return {
      ...item,
      pathD,
    };
  });

  const activeItem = severities.find((s) => s.id === activeSev) || severities[0];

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
        <span className="text-[10px] font-mono text-zinc-400">
          {formatCount(total)} Interceptions
        </span>
      </div>

      {/* Donut and Legend Row */}
      <div className="my-3 flex flex-col sm:flex-row items-center justify-around gap-4">
        {/* SVG Donut */}
        <div className="relative shrink-0 flex items-center justify-center">
          <svg
            viewBox={`0 0 ${size} ${size}`}
            className="w-36 h-36 aspect-square select-none overflow-visible"
          >
            {slices.map((slice) => {
              const isHovered = activeSev === slice.id;
              const isDimmed = activeSev !== null && !isHovered;

              return (
                <path
                  key={slice.id}
                  d={slice.pathD}
                  fill={slice.color}
                  stroke="#0e1320"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                  opacity={isDimmed ? 0.35 : 1}
                  className="transition-all duration-200 cursor-pointer hover:brightness-110"
                  onMouseEnter={() => setActiveSev(slice.id)}
                  onMouseLeave={() => setActiveSev(null)}
                />
              );
            })}
          </svg>

          {/* Center Text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center">
            <span className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider">
              {activeItem.name}
            </span>
            <span
              className="text-xl font-bold font-mono tracking-tight"
              style={{ color: activeItem.color }}
            >
              {activeItem.percentage}%
            </span>
          </div>
        </div>

        {/* Severity Legend */}
        <div className="space-y-2 text-xs w-full sm:w-auto">
          {severities.map((sev) => (
            <div
              key={sev.id}
              onMouseEnter={() => setActiveSev(sev.id)}
              onMouseLeave={() => setActiveSev(null)}
              className={`flex items-center justify-between gap-4 p-1.5 rounded-lg transition-colors cursor-pointer ${
                activeSev === sev.id ? "bg-zinc-800/60" : "hover:bg-zinc-900/40"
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
