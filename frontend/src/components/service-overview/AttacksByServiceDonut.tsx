"use client";

import React, { useState } from "react";
import { useTelemetry } from "@/context/TelemetryContext";

interface DonutItem {
  id: string;
  name: string;
  color: string;
  attacks: number;
  percentage: number;
}

const SERVICE_CONFIG = [
  { id: "ssh", name: "SSH", color: "#38bdf8", key: "SSH" },
  { id: "http", name: "HTTP/HTTPS", color: "#f97316", key: "HTTP/HTTPS" },
  { id: "rdp", name: "RDP", color: "#a855f7", key: "RDP" },
  { id: "ftp", name: "FTP", color: "#f43f5e", key: "FTP" },
  { id: "telnet", name: "Telnet", color: "#10b981", key: "Telnet" },
  { id: "web", name: "Web (HTTP/HTTPS)", color: "#06b6d4", key: "Web (HTTP/HTTPS)" },
  { id: "mysql", name: "MySQL", color: "#f59e0b", key: "MySQL" },
  { id: "other", name: "Other", color: "#64748b", key: "Other" },
];

export const AttacksByServiceDonut: React.FC = () => {
  const { hitCount, snapshot } = useTelemetry();
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const total = hitCount;
  const serviceHits = snapshot?.serviceHits || {};

  // Build items dynamically
  const items: DonutItem[] = SERVICE_CONFIG.map((cfg) => {
    let attacks = serviceHits[cfg.key] || 0;
    if (cfg.id === "web") {
      attacks = snapshot?.targetedPortHits?.["HTTPS (443)"] || 0;
    }
    const percentage = total > 0 ? Number(((attacks / total) * 100).toFixed(1)) : 0;
    return {
      id: cfg.id,
      name: cfg.name,
      color: cfg.color,
      attacks,
      percentage,
    };
  });

  const activeItems = items.filter((it) => it.attacks > 0);

  // Compact viewBox dimensions for pixel-perfect fit without overflow
  const size = 180;
  const center = size / 2;
  const radius = 60;
  const innerRadius = 40;

  const slices = activeItems.map((item, idx) => {
    const prevPercentageSum = activeItems
      .slice(0, idx)
      .reduce((sum, prev) => sum + prev.percentage, 0);
    const startAngle = -90 + (prevPercentageSum / 100) * 360;
    const sliceAngle = Math.max(2, (item.percentage / 100) * 360);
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

    const midAngle = startAngle + sliceAngle / 2;
    const midRad = (midAngle * Math.PI) / 180;
    const labelRadius = radius + 14;
    const lx = center + labelRadius * Math.cos(midRad);
    const ly = center + labelRadius * Math.sin(midRad);

    return {
      ...item,
      pathD,
      lx,
      ly,
    };
  });

  return (
    <div className="h-full flex-1 flex flex-col justify-between rounded-xl border border-zinc-700/80 bg-[#0e1320] p-4 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="pb-2.5 border-b border-zinc-800/80 flex items-center justify-between">
        <h3 className="text-xs font-semibold text-white tracking-tight">
          Attacks by Service <span className="text-zinc-400 font-normal">(24h)</span>
        </h3>
        {total > 0 ? (
          <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-sky-500/10 text-sky-400 border border-sky-500/30">
            {total.toLocaleString()} total
          </span>
        ) : (
          <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-zinc-800 text-zinc-400 border border-zinc-700">
            0 hits
          </span>
        )}
      </div>

      {/* Donut and Legend Flex Container */}
      <div className="my-2 flex-1 flex flex-row items-center justify-between gap-2 sm:gap-3 min-w-0">
        {/* Donut Chart SVG */}
        <div className="relative shrink-0 flex items-center justify-center">
          <svg
            viewBox={`0 0 ${size} ${size}`}
            className="w-32 h-32 sm:w-36 sm:h-36 select-none overflow-visible"
          >
            {/* Background inactive ring */}
            <circle
              cx={center}
              cy={center}
              r={(radius + innerRadius) / 2}
              fill="none"
              stroke="#1e293b"
              strokeWidth={radius - innerRadius}
              opacity="0.5"
            />

            {/* Active Slices */}
            {slices.map((slice) => {
              const isHovered = hoveredId === slice.id;
              return (
                <path
                  key={slice.id}
                  d={slice.pathD}
                  fill={slice.color}
                  stroke="#0e1320"
                  strokeWidth="1.5"
                  opacity={hoveredId && !isHovered ? 0.35 : 1}
                  className="transition-all duration-200 cursor-pointer"
                  onMouseEnter={() => setHoveredId(slice.id)}
                  onMouseLeave={() => setHoveredId(null)}
                />
              );
            })}

            {/* Percentage labels outside slices */}
            {slices.map((slice) => {
              if (slice.percentage < 4) return null;
              const isHovered = hoveredId === slice.id;
              return (
                <text
                  key={`lbl-${slice.id}`}
                  x={slice.lx}
                  y={slice.ly + 3}
                  textAnchor="middle"
                  fill={isHovered ? "#ffffff" : "#94a3b8"}
                  fontSize="7.5"
                  fontFamily="monospace"
                  fontWeight="600"
                >
                  {slice.percentage}%
                </text>
              );
            })}

            {/* Center Label */}
            <text
              x={center}
              y={center - 3}
              textAnchor="middle"
              className="font-mono text-xs sm:text-sm font-bold fill-white"
            >
              {total.toLocaleString()}
            </text>
            <text
              x={center}
              y={center + 10}
              textAnchor="middle"
              className="text-[7.5px] uppercase tracking-wider fill-zinc-400 font-sans"
            >
              Total Attacks
            </text>
          </svg>
        </div>

        {/* Legend */}
        <div className="flex-1 flex flex-col justify-center space-y-1 sm:space-y-1.5 min-w-0 pr-1">
          {items.map((item) => {
            const isHovered = hoveredId === item.id;
            return (
              <div
                key={item.id}
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
                className={`flex items-center justify-between text-[11px] font-mono transition-opacity cursor-pointer ${
                  isHovered ? "text-white font-semibold" : "text-zinc-300"
                } ${hoveredId && !isHovered ? "opacity-35" : "opacity-100"}`}
              >
                <div className="flex items-center gap-1.5 truncate">
                  <span
                    className="h-1.5 w-1.5 rounded-full shrink-0"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="truncate">{item.name}</span>
                </div>
                <div className="flex items-center gap-1.5 shrink-0 pl-1">
                  <span className="text-zinc-400">{item.attacks.toLocaleString()}</span>
                  <span className="w-9 text-right text-zinc-500 font-sans">{item.percentage}%</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
