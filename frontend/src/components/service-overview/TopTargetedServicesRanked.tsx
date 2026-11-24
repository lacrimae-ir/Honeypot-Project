"use client";

import React, { useState } from "react";
import { useTelemetry } from "@/context/TelemetryContext";

interface RankedItem {
  id: string;
  name: string;
  color: string;
  attacks: number;
  percentage: number;
}

export const TopTargetedServicesRanked: React.FC = () => {
  const { hitCount, snapshot } = useTelemetry();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const serviceHits = snapshot?.serviceHits || {};
  const total = hitCount;

  const rawItems = [
    { id: "ssh", name: "SSH", color: "#38bdf8", attacks: serviceHits["SSH"] || 0 },
    { id: "http", name: "HTTP/HTTPS", color: "#f97316", attacks: serviceHits["HTTP/HTTPS"] || 0 },
    { id: "rdp", name: "RDP", color: "#a855f7", attacks: serviceHits["RDP"] || 0 },
    { id: "ftp", name: "FTP", color: "#f43f5e", attacks: serviceHits["FTP"] || 0 },
    { id: "telnet", name: "Telnet", color: "#10b981", attacks: serviceHits["Telnet"] || 0 },
    {
      id: "web",
      name: "Web (HTTP/HTTPS)",
      color: "#06b6d4",
      attacks: snapshot?.targetedPortHits?.["HTTPS (443)"] || 0,
    },
    { id: "mysql", name: "MySQL", color: "#f59e0b", attacks: serviceHits["MySQL"] || 0 },
    { id: "other", name: "Other", color: "#64748b", attacks: serviceHits["Other"] || 0 },
  ];

  const items: RankedItem[] = rawItems
    .map((item) => ({
      ...item,
      percentage: total > 0 ? Number(((item.attacks / total) * 100).toFixed(1)) : 0,
    }))
    .sort((a, b) => b.attacks - a.attacks);

  const maxAttacks = Math.max(1, Math.max(...items.map((i) => i.attacks)));

  return (
    <div className="h-full flex-1 flex flex-col justify-between rounded-xl border border-zinc-700/80 bg-[#0e1320] p-4 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="pb-2.5 border-b border-zinc-800/80">
        <h3 className="text-xs font-semibold text-white tracking-tight">
          Top Targeted Services <span className="text-zinc-400 font-normal">(Last 7 Days)</span>
        </h3>
      </div>

      {/* Ranked List */}
      <div className="mt-2 space-y-2 flex-1 flex flex-col justify-between">
        {items.map((item, idx) => {
          const isHovered = hoveredIdx === idx;
          const barWidthPercent = item.attacks === 0 ? 0 : (item.attacks / maxAttacks) * 100;

          return (
            <div
              key={item.id}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              className={`p-1 rounded transition-colors cursor-pointer ${
                isHovered ? "bg-zinc-800/40" : "hover:bg-zinc-800/20"
              }`}
            >
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="font-medium text-zinc-300">
                  <span className="font-mono text-zinc-500 mr-1.5">{idx + 1}.</span>
                  <span>{item.name}</span>
                </span>

                <div className="flex items-center gap-2 font-mono text-[11px]">
                  <span
                    className={`font-semibold ${item.attacks > 0 ? "text-white" : "text-zinc-500"}`}
                  >
                    {item.attacks.toLocaleString()}
                  </span>
                  <span className="text-zinc-400 w-10 text-right">{item.percentage}%</span>
                </div>
              </div>

              {/* Progress bar */}
              <div className="w-full h-1.5 rounded-full bg-zinc-800/80 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${barWidthPercent}%`,
                    backgroundColor: item.color,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
