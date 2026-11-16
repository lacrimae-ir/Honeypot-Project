"use client";

import React, { useState } from "react";
import { SERVICE_SHARES } from "../../data/serviceOverviewData";

export const TopTargetedServicesRanked: React.FC = () => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const maxAttacks = 64775;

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
        {SERVICE_SHARES.map((item, idx) => {
          const isHovered = hoveredIdx === idx;
          const barWidthPercent = (item.attacks / maxAttacks) * 100;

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
                  <span className="text-white font-semibold">{item.attacks.toLocaleString()}</span>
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
