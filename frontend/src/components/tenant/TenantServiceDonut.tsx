"use client";

import React, { useState } from "react";
import { useTelemetry } from "@/context/TelemetryContext";

interface ServiceItem {
  id: string;
  name: string;
  volumeGb: number;
  percentage: number;
  color: string;
}

export const TenantServiceDonut: React.FC = () => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const { snapshot, hitCount } = useTelemetry();

  const totalGb = snapshot ? snapshot.totalDataGb : 0;

  // Dynamic services breakdown
  const rawServices: Array<{ id: string; name: string; hitKey: string; color: string }> = [
    { id: "ssh", name: "SSH", hitKey: "SSH", color: "#38bdf8" },
    { id: "http_https", name: "HTTP/HTTPS", hitKey: "HTTP/HTTPS", color: "#34d399" },
    { id: "rdp", name: "RDP", hitKey: "RDP", color: "#a78bfa" },
    { id: "telnet", name: "Telnet", hitKey: "Telnet", color: "#f472b6" },
    { id: "ftp", name: "FTP", hitKey: "FTP", color: "#fb923c" },
    { id: "mysql", name: "MySQL", hitKey: "MySQL", color: "#22d3ee" },
    { id: "other", name: "Other", hitKey: "Other", color: "#94a3b8" },
  ];

  const items: ServiceItem[] = rawServices.map((svc) => {
    const hits =
      (snapshot?.serviceHits?.[svc.hitKey] ?? 0) +
      (svc.id === "http_https" ? (snapshot?.serviceHits?.["Web (HTTP/HTTPS)"] ?? 0) : 0);
    const percentage = hitCount > 0 ? Math.round((hits / hitCount) * 100) : 0;
    const volumeGb = totalGb > 0 ? Number(((totalGb * percentage) / 100).toFixed(2)) : 0;

    return {
      id: svc.id,
      name: svc.name,
      volumeGb,
      percentage,
      color: svc.color,
    };
  });

  // Compute SVG Donut Slices
  const size = 180;
  const center = size / 2;
  const radius = 62;
  const innerRadius = 42;

  const totalPercentage = items.reduce((sum, curr) => sum + curr.percentage, 0);

  const slices = items
    .filter((item) => item.percentage > 0)
    .map((item, idx, filtered) => {
      const prevPercentageSum = filtered
        .slice(0, idx)
        .reduce((sum, curr) => sum + curr.percentage, 0);

      const startAngle = (prevPercentageSum / Math.max(totalPercentage, 1)) * 360 - 90;
      const sliceAngle = (item.percentage / Math.max(totalPercentage, 1)) * 360;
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

      const pathD = [
        `M ${x1} ${y1}`,
        `A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2}`,
        `L ${ix1} ${iy1}`,
        `A ${innerRadius} ${innerRadius} 0 ${largeArc} 0 ${ix2} ${iy2}`,
        "Z",
      ].join(" ");

      return {
        ...item,
        pathD,
      };
    });

  const centerDisplay = totalGb > 0 ? `${totalGb} GB` : "0 MB";

  return (
    <div className="rounded-xl border border-zinc-700/80 bg-[#0e1320] p-4.5 shadow-sm flex flex-col justify-between h-full">
      {/* Card Header */}
      <div>
        <h3 className="text-xs font-semibold text-white tracking-tight">
          Service Contribution Overview
        </h3>
        <p className="text-[11px] text-zinc-400 mt-0.5">Data volume by honeypot service</p>
      </div>

      {/* Donut and Legend Row */}
      <div className="my-2 flex-1 flex flex-row items-center justify-between gap-3 min-w-0">
        {/* SVG Donut */}
        <div className="relative shrink-0 flex items-center justify-center">
          <svg viewBox={`0 0 ${size} ${size}`} className="w-32 h-32 sm:w-36 sm:h-36 select-none">
            {/* Background Empty Ring */}
            <circle
              cx={center}
              cy={center}
              r={(radius + innerRadius) / 2}
              fill="transparent"
              stroke="#1e293b"
              strokeWidth={radius - innerRadius}
            />

            {slices.map((slice) => {
              const isHovered = hoveredId === slice.id;
              return (
                <path
                  key={slice.id}
                  d={slice.pathD}
                  fill={slice.color}
                  stroke="#0e1320"
                  strokeWidth="1.5"
                  opacity={hoveredId && !isHovered ? 0.4 : 1}
                  className="transition-all duration-200 cursor-pointer"
                  onMouseEnter={() => setHoveredId(slice.id)}
                  onMouseLeave={() => setHoveredId(null)}
                />
              );
            })}
          </svg>

          {/* Center Hole Text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="font-mono text-sm sm:text-base font-bold text-white tracking-tight">
              {hoveredId
                ? `${items.find((i) => i.id === hoveredId)?.volumeGb || 0} GB`
                : centerDisplay}
            </span>
            <span className="text-[9px] text-zinc-400 font-medium">
              {hoveredId ? items.find((i) => i.id === hoveredId)?.name : "Total Data"}
            </span>
          </div>
        </div>

        {/* Legend List */}
        <div className="flex-1 min-w-0 space-y-1 font-mono text-[11px]">
          {items.map((item) => {
            const isHovered = hoveredId === item.id;
            return (
              <div
                key={item.id}
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
                className={`flex items-center justify-between gap-1 px-1.5 py-0.5 rounded transition-colors cursor-pointer ${
                  isHovered ? "bg-zinc-800/60" : "hover:bg-zinc-800/30"
                }`}
              >
                <div className="flex items-center gap-1.5 min-w-0 truncate">
                  <span
                    className="h-2 w-2 rounded-full shrink-0"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-zinc-300 truncate text-[11px] font-sans">{item.name}</span>
                </div>
                <div className="flex items-center gap-1.5 shrink-0 text-right">
                  <span className="text-white font-semibold">{item.volumeGb} GB</span>
                  <span className="text-zinc-500 text-[10px] w-7 text-right">
                    {item.percentage}%
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
