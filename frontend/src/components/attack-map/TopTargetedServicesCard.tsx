"use client";

import React from "react";
import { Server } from "lucide-react";
import { TARGETED_SERVICES_METRICS } from "../../data/attackMapData";

export const TopTargetedServicesCard: React.FC = () => {
  return (
    <div className="h-full flex-1 flex flex-col justify-between rounded-xl border border-zinc-700/80 bg-[#0e1320] p-4.5 shadow-sm">
      {/* Header */}
      <div className="flex items-center gap-2 pb-3 border-b border-zinc-800/80">
        <Server className="h-4 w-4 text-sky-400" />
        <h3 className="text-xs font-semibold text-white tracking-tight">Top Targeted Services</h3>
      </div>

      {/* Rows */}
      <div className="mt-3 space-y-3 flex-1 flex flex-col justify-between">
        {TARGETED_SERVICES_METRICS.map((item) => (
          <div key={item.service} className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-zinc-300">
                {item.service}{" "}
                {item.port !== "-" && (
                  <span className="text-[11px] text-zinc-500 font-mono">({item.port})</span>
                )}
              </span>

              <div className="flex items-center gap-2 font-mono text-[11px]">
                <span className="text-zinc-400">{item.percentage}%</span>
                <span className="text-white font-semibold">{item.attacks.toLocaleString()}</span>
              </div>
            </div>

            {/* Progress bar */}
            <div className="w-full h-1.5 rounded-full bg-zinc-800/80 overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${item.percentage}%`,
                  backgroundColor: item.barColor,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
