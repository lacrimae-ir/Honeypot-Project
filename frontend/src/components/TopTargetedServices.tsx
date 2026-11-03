"use client";

import React, { useState } from "react";
import { TOP_TARGETED_SERVICES } from "../data/mockData";

export const TopTargetedServices: React.FC = () => {
  const [hoveredService, setHoveredService] = useState<string | null>(null);

  // Maximum value for proportional width calculation (SSH is highest at 64,775)
  const maxCount = 64775;

  return (
    <div className="flex flex-col justify-between rounded-xl border border-zinc-800/80 bg-[#0e1320] p-5 shadow-sm">
      <div>
        {/* Header */}
        <div className="pb-3">
          <h2 className="text-base font-semibold text-white tracking-tight">
            Top Targeted Services
          </h2>
          <p className="mt-0.5 text-xs text-zinc-400">Observed attempts by destination port</p>
        </div>

        {/* Horizontal Bar Chart */}
        <div className="mt-3 space-y-2.5">
          {TOP_TARGETED_SERVICES.map((item) => {
            const isHovered = hoveredService === item.service;
            const barWidthPercent = (item.count / maxCount) * 100;

            return (
              <div
                key={item.service}
                onMouseEnter={() => setHoveredService(item.service)}
                onMouseLeave={() => setHoveredService(null)}
                className={`rounded-lg p-1.5 transition-colors cursor-pointer ${
                  isHovered ? "bg-zinc-800/40" : "hover:bg-zinc-800/20"
                }`}
              >
                {/* Labels row */}
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <div className="flex items-center gap-1.5">
                    <span className="font-semibold text-zinc-200">{item.service}</span>
                    <span className="font-mono text-[11px] text-zinc-500">({item.port})</span>
                  </div>
                  <span className="font-mono text-xs font-semibold text-white">
                    {item.count.toLocaleString()}
                  </span>
                </div>

                {/* Progress bar container */}
                <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-800/70">
                  <div
                    style={{ width: `${barWidthPercent}%` }}
                    className={`h-full rounded-full transition-all duration-300 ${
                      isHovered
                        ? "bg-gradient-to-r from-sky-400 to-cyan-300 shadow-[0_0_8px_rgba(56,189,248,0.5)]"
                        : "bg-gradient-to-r from-sky-500/80 to-sky-400/80"
                    }`}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer Meta */}
      <div className="mt-4 pt-3 border-t border-zinc-800/70 flex items-center justify-between text-[11px] text-zinc-500">
        <span>Port Range Analysis</span>
        <span className="font-mono text-zinc-400">Layer 4/7 Traps</span>
      </div>
    </div>
  );
};
