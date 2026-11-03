"use client";

import React, { useState } from "react";
import { SERVICE_SHARES } from "../data/mockData";

export const AttacksByService: React.FC = () => {
  const [activeKey, setActiveKey] = useState<string | null>(null);

  return (
    <div className="flex flex-col justify-between rounded-xl border border-zinc-800/80 bg-[#0e1320] p-5 shadow-sm">
      <div>
        {/* Header */}
        <div className="pb-4">
          <h2 className="text-base font-semibold text-white tracking-tight">Attacks by Service</h2>
          <p className="mt-0.5 text-xs text-zinc-400">Share of attacks · Last 24 hours</p>
        </div>

        {/* Segmented Stacked Progress Bar */}
        <div className="relative mt-2">
          <div className="flex h-3.5 w-full overflow-hidden rounded-full bg-zinc-800/60 p-0.5 gap-0.5">
            {SERVICE_SHARES.map((item) => {
              const isHovered = activeKey === item.key;
              return (
                <div
                  key={item.key}
                  onMouseEnter={() => setActiveKey(item.key)}
                  onMouseLeave={() => setActiveKey(null)}
                  style={{
                    width: `${item.percentage}%`,
                    backgroundColor: item.color,
                  }}
                  className={`h-full rounded-xs transition-all duration-200 cursor-pointer ${
                    isHovered ? "brightness-125 scale-y-110 shadow-sm" : "opacity-90"
                  }`}
                  title={`${item.name}: ${item.percentage}%`}
                />
              );
            })}
          </div>
        </div>

        {/* Breakdown Legend Grid */}
        <div className="mt-6 space-y-3">
          {SERVICE_SHARES.map((item) => {
            const isHovered = activeKey === item.key;

            return (
              <div
                key={item.key}
                onMouseEnter={() => setActiveKey(item.key)}
                onMouseLeave={() => setActiveKey(null)}
                className={`flex items-center justify-between rounded-md px-2 py-1.5 transition-colors cursor-pointer ${
                  isHovered ? "bg-zinc-800/40" : "hover:bg-zinc-800/20"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className="h-2.5 w-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-xs font-medium text-zinc-300">{item.name}</span>
                </div>

                <div className="flex items-center gap-3 font-mono">
                  <span className="text-xs font-semibold text-white">{item.percentage}%</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer Meta */}
      <div className="mt-4 pt-3 border-t border-zinc-800/70 text-[11px] text-zinc-500 flex items-center justify-between">
        <span>Protocol Fingerprinting</span>
        <span className="font-mono text-zinc-400">100% Classified</span>
      </div>
    </div>
  );
};
