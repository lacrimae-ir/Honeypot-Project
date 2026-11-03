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

        {/* Segmented Stacked Progress Bar - Perfectly flat, uniform height, zero jumping */}
        <div className="relative mt-2">
          <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-zinc-800/80">
            {SERVICE_SHARES.map((item, index) => {
              const isHovered = activeKey === item.key;
              const isDimmed = activeKey !== null && !isHovered;

              return (
                <div
                  key={item.key}
                  onMouseEnter={() => setActiveKey(item.key)}
                  onMouseLeave={() => setActiveKey(null)}
                  style={{
                    width: `${item.percentage}%`,
                    backgroundColor: item.color,
                  }}
                  className={`h-full transition-opacity duration-150 cursor-pointer ${
                    index !== 0 ? "border-l-[1.5px] border-[#0e1320]" : ""
                  } ${isDimmed ? "opacity-35" : "opacity-100"} ${
                    isHovered ? "brightness-115" : ""
                  }`}
                  title={`${item.name}: ${item.percentage}%`}
                />
              );
            })}
          </div>
        </div>

        {/* Breakdown Legend - Clean single-column list with uniform vertical rhythm */}
        <div className="mt-6 divide-y divide-zinc-800/50">
          {SERVICE_SHARES.map((item) => {
            const isHovered = activeKey === item.key;
            const isDimmed = activeKey !== null && !isHovered;

            return (
              <div
                key={item.key}
                onMouseEnter={() => setActiveKey(item.key)}
                onMouseLeave={() => setActiveKey(null)}
                className={`flex items-center justify-between py-2 transition-all cursor-pointer ${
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
