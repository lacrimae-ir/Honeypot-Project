"use client";

import React, { useState } from "react";
import { useTelemetry } from "@/context/TelemetryContext";

export const TenantReportsByCategory: React.FC = () => {
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);
  const { snapshot } = useTelemetry();

  const categories = snapshot?.reports?.categories || [
    { id: "threat_intel", name: "Threat Intelligence", count: 0, percentage: 0, color: "#3b82f6" },
    { id: "attack_trend", name: "Attack Trend", count: 0, percentage: 0, color: "#f59e0b" },
    { id: "service_analysis", name: "Service Analysis", count: 0, percentage: 0, color: "#06b6d4" },
    { id: "malware_analysis", name: "Malware Analysis", count: 0, percentage: 0, color: "#a855f7" },
    { id: "vulnerability", name: "Vulnerability", count: 0, percentage: 0, color: "#10b981" },
    { id: "other", name: "Other", count: 0, percentage: 0, color: "#64748b" },
  ];

  // Donut geometry
  const size = 180;
  const strokeWidth = 24;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  const totalReports = categories.reduce((sum, item) => sum + item.count, 0);

  // Precompute strokeDasharray offsets purely without variable mutation
  const slices = categories.map((item, idx) => {
    const strokeDasharray = `${(item.percentage / 100) * circumference} ${circumference}`;
    const strokeDashoffset = -categories
      .slice(0, idx)
      .reduce((acc, prev) => acc + (prev.percentage / 100) * circumference, 0);

    return {
      ...item,
      strokeDasharray,
      strokeDashoffset,
    };
  });

  return (
    <div className="flex flex-col justify-between rounded-xl border border-zinc-800/80 bg-[#0e1320] p-5 shadow-sm h-full">
      <div>
        {/* Header */}
        <div className="pb-2">
          <h2 className="text-base font-semibold text-white tracking-tight">Reports by Category</h2>
          <p className="mt-0.5 text-xs text-zinc-400">Distribution across report classifications</p>
        </div>

        {/* Content: Donut + Legend */}
        <div className="mt-4 flex flex-col sm:flex-row items-center gap-3.5 xl:gap-5 justify-between min-w-0">
          {/* SVG Donut */}
          <div className="relative shrink-0 flex items-center justify-center w-32 h-32 xl:w-36 xl:h-36">
            <svg viewBox={`0 0 ${size} ${size}`} className="w-full h-full transform -rotate-90">
              {/* Background ring */}
              <circle
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="transparent"
                stroke="#1e293b"
                strokeWidth={strokeWidth}
              />
              {slices.map((slice) => {
                const isHovered = hoveredCategory === slice.id;
                const isDimmed = hoveredCategory !== null && !isHovered;

                return (
                  <circle
                    key={slice.id}
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="transparent"
                    stroke={slice.color}
                    strokeWidth={isHovered ? strokeWidth + 3 : strokeWidth}
                    strokeDasharray={slice.strokeDasharray}
                    strokeDashoffset={slice.strokeDashoffset}
                    className="transition-all duration-200 cursor-pointer"
                    opacity={isDimmed ? 0.35 : 1}
                    onMouseEnter={() => setHoveredCategory(slice.id)}
                    onMouseLeave={() => setHoveredCategory(null)}
                  />
                );
              })}
            </svg>

            {/* Donut Center Metrics */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none px-2">
              <span className="text-xl xl:text-2xl font-bold font-mono text-white tracking-tight leading-none">
                {totalReports}
              </span>
              <span className="text-[9px] text-zinc-400 uppercase tracking-wider font-medium mt-1">
                Total Reports
              </span>
            </div>
          </div>

          {/* Breakdown Legend */}
          <div className="w-full min-w-0 flex-1 space-y-1.5">
            {categories.map((cat) => {
              const isHovered = hoveredCategory === cat.id;
              const isDimmed = hoveredCategory !== null && !isHovered;

              return (
                <div
                  key={cat.id}
                  onMouseEnter={() => setHoveredCategory(cat.id)}
                  onMouseLeave={() => setHoveredCategory(null)}
                  className={`flex items-center justify-between gap-2 text-[11px] px-1.5 py-1 rounded-md transition-colors cursor-pointer min-w-0 ${
                    isHovered ? "bg-zinc-800/50" : "hover:bg-zinc-800/20"
                  } ${isDimmed ? "opacity-35" : "opacity-100"}`}
                >
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span
                      className="h-2 w-2 rounded-full shrink-0"
                      style={{ backgroundColor: cat.color }}
                    />
                    <span className="text-zinc-300 font-medium truncate">{cat.name}</span>
                  </div>
                  <div className="flex items-center gap-1 font-mono text-zinc-400 shrink-0">
                    <span className="text-white font-semibold">{cat.count}</span>
                    <span className="text-[10.5px] text-zinc-500">({cat.percentage}%)</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Footer Meta */}
      <div className="mt-4 pt-3 border-t border-zinc-800/70 flex items-center justify-between text-[11px] text-zinc-500 font-mono">
        <span>Classification Coverage</span>
        <span className="text-zinc-400 font-medium">100% Normalized</span>
      </div>
    </div>
  );
};
