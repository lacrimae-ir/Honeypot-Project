"use client";

import React, { useState } from "react";
import { useTelemetry } from "@/context/TelemetryContext";

interface ServiceItem {
  key: string;
  name: string;
  color: string;
}

const SERVICE_ITEMS: ServiceItem[] = [
  { key: "Web (HTTP/HTTPS)", name: "Web (HTTP/HTTPS)", color: "#38bdf8" },
  { key: "SSH", name: "SSH", color: "#60a5fa" },
  { key: "RDP", name: "RDP", color: "#f43f5e" },
  { key: "FTP", name: "FTP", color: "#fbbf24" },
  { key: "Telnet", name: "Telnet", color: "#34d399" },
  { key: "Other", name: "Other", color: "#64748b" },
];

export const AttacksByService: React.FC = () => {
  const { hitCount, snapshot } = useTelemetry();
  const [activeKey, setActiveKey] = useState<string | null>(null);

  const totalWidth = 1000;
  const barHeight = 12;
  const rx = barHeight / 2;
  const gap = 3;

  const serviceHits = snapshot?.serviceHits || {};
  const totalAttacks = hitCount;

  // Compute percentages dynamically
  const shares = SERVICE_ITEMS.map((item) => {
    const count = serviceHits[item.key] || 0;
    const percentage = totalAttacks > 0 ? Number(((count / totalAttacks) * 100).toFixed(1)) : 0;
    return {
      ...item,
      count,
      percentage,
    };
  });

  const activeServices = shares.filter((s) => s.percentage > 0);
  const numGaps = Math.max(0, activeServices.length - 1);
  const availableWidth = totalWidth - numGaps * gap;

  // Segment positions computed purely without variable mutation
  const segments = shares.map((item, idx) => {
    if (totalAttacks === 0 || item.percentage === 0) {
      return { ...item, x: 0, w: 0 };
    }
    const w = (item.percentage / 100) * availableWidth;
    const x = shares.slice(0, idx).reduce((acc, prev) => {
      const prevW = prev.percentage > 0 ? (prev.percentage / 100) * availableWidth + gap : 0;
      return acc + prevW;
    }, 0);
    return { ...item, x, w };
  });

  return (
    <div className="flex flex-col justify-between rounded-xl border border-zinc-800/80 bg-[#0e1320] p-5 shadow-sm">
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="pb-4 flex items-start justify-between">
          <div>
            <h2 className="text-base font-semibold text-white tracking-tight">
              Attacks by Service
            </h2>
            <p className="mt-0.5 text-xs text-zinc-400">Share of attacks · Last 24 hours</p>
          </div>
          {totalAttacks > 0 ? (
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-sky-500/10 text-sky-400 border border-sky-500/30">
              {totalAttacks.toLocaleString()} total
            </span>
          ) : (
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-800 text-zinc-400 border border-zinc-700">
              0 recorded
            </span>
          )}
        </div>

        {/* SVG Segmented Progress Bar */}
        <div className="relative mt-2 select-none">
          <svg
            viewBox={`0 0 ${totalWidth} ${barHeight}`}
            className="w-full h-3 overflow-hidden block"
            preserveAspectRatio="none"
          >
            <defs>
              <clipPath id="serviceBarCapsule">
                <rect x="0" y="0" width={totalWidth} height={barHeight} rx={rx} ry={rx} />
              </clipPath>
            </defs>

            {/* Background Track when 0 attacks */}
            <rect
              x="0"
              y="0"
              width={totalWidth}
              height={barHeight}
              rx={rx}
              ry={rx}
              fill="#182235"
              opacity="0.6"
            />

            {/* Clipped Segments */}
            {totalAttacks > 0 && (
              <g clipPath="url(#serviceBarCapsule)">
                {segments.map((item) => {
                  if (item.w <= 0) return null;
                  const isHovered = activeKey === item.key;
                  const isDimmed = activeKey !== null && !isHovered;

                  return (
                    <rect
                      key={item.key}
                      x={item.x}
                      y="0"
                      width={item.w}
                      height={barHeight}
                      fill={item.color}
                      opacity={isDimmed ? 0.35 : 1}
                      className="transition-all duration-300 cursor-pointer"
                      onMouseEnter={() => setActiveKey(item.key)}
                      onMouseLeave={() => setActiveKey(null)}
                    >
                      <title>{`${item.name}: ${item.count} attacks (${item.percentage}%)`}</title>
                    </rect>
                  );
                })}
              </g>
            )}
          </svg>
        </div>

        {/* Breakdown Legend */}
        <div className="mt-5 flex-1 flex flex-col justify-between divide-y divide-zinc-800/50">
          {shares.map((item) => {
            const isHovered = activeKey === item.key;
            const isDimmed = activeKey !== null && !isHovered;

            return (
              <div
                key={item.key}
                onMouseEnter={() => setActiveKey(item.key)}
                onMouseLeave={() => setActiveKey(null)}
                className={`flex flex-1 items-center justify-between py-2 transition-all cursor-pointer ${
                  isHovered ? "bg-zinc-800/30 px-2 rounded-md -mx-2" : "hover:text-white"
                } ${isDimmed ? "opacity-40" : "opacity-100"}`}
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className="h-2 w-2 rounded-full shrink-0"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-xs font-medium text-zinc-300">{item.name}</span>
                </div>

                <div className="flex items-center gap-3 font-mono">
                  {item.count > 0 && (
                    <span className="text-[11px] text-zinc-400">
                      {item.count.toLocaleString()} hits
                    </span>
                  )}
                  <span
                    className={`text-xs font-semibold ${item.percentage > 0 ? "text-white" : "text-zinc-500"}`}
                  >
                    {item.percentage}%
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer Meta */}
      <div className="mt-4 pt-3 border-t border-zinc-800/70 text-[11px] text-zinc-500 flex items-center justify-between">
        <span>Protocol Fingerprinting</span>
        <span className="font-mono text-zinc-400">
          {totalAttacks > 0 ? "100% Classified" : "Awaiting simulator stream"}
        </span>
      </div>
    </div>
  );
};
