"use client";

import React, { useState } from "react";
import { SERVICE_SHARES } from "../data/mockData";

export const AttacksByService: React.FC = () => {
  const [activeKey, setActiveKey] = useState<string | null>(null);

  // SVG dimensions for mathematically exact, sub-pixel perfect rendering
  const totalWidth = 1000;
  const barHeight = 12;
  const rx = barHeight / 2; // 6px for perfect capsule caps
  const gap = 3; // Exactly 3px crisp gap between segments
  const numGaps = SERVICE_SHARES.length - 1; // 5 gaps
  const availableWidth = totalWidth - numGaps * gap; // 985

  // Compute exact coordinates for each segment purely without variable mutation
  const segments = SERVICE_SHARES.map((item, idx) => {
    const w = (item.percentage / 100) * availableWidth;
    const x = SERVICE_SHARES.slice(0, idx).reduce((acc, prev) => {
      const prevW = (prev.percentage / 100) * availableWidth;
      return acc + prevW + gap;
    }, 0);
    return {
      ...item,
      x,
      w,
    };
  });

  return (
    <div className="flex flex-col justify-between rounded-xl border border-zinc-800/80 bg-[#0e1320] p-5 shadow-sm">
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="pb-4">
          <h2 className="text-base font-semibold text-white tracking-tight">Attacks by Service</h2>
          <p className="mt-0.5 text-xs text-zinc-400">Share of attacks · Last 24 hours</p>
        </div>

        {/* SVG Segmented Progress Bar - 100% flat, zero sub-pixel rounding jitter */}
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

            {/* Clipped Segments */}
            <g clipPath="url(#serviceBarCapsule)">
              {segments.map((item) => {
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
                    className="transition-opacity duration-150 cursor-pointer"
                    onMouseEnter={() => setActiveKey(item.key)}
                    onMouseLeave={() => setActiveKey(null)}
                  >
                    <title>{`${item.name}: ${item.percentage}%`}</title>
                  </rect>
                );
              })}
            </g>
          </svg>
        </div>

        {/* Breakdown Legend - Evenly distributed vertically */}
        <div className="mt-5 flex-1 flex flex-col justify-between divide-y divide-zinc-800/50">
          {SERVICE_SHARES.map((item) => {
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
