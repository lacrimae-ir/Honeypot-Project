"use client";

import React, { useState } from "react";
import { SERVICE_SHARES } from "../../data/serviceOverviewData";

export const AttacksByServiceDonut: React.FC = () => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const total = 284732;
  const items = SERVICE_SHARES;

  // Compact viewBox dimensions for pixel-perfect fit without overflow
  const size = 180;
  const center = size / 2;
  const radius = 60;
  const innerRadius = 40;

  const slices = items.map((item, idx) => {
    const prevPercentageSum = items.slice(0, idx).reduce((sum, prev) => sum + prev.percentage, 0);
    const startAngle = -90 + (prevPercentageSum / 100) * 360;
    const sliceAngle = (item.percentage / 100) * 360;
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

    const pathD = `M ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2} L ${ix1} ${iy1} A ${innerRadius} ${innerRadius} 0 ${largeArc} 0 ${ix2} ${iy2} Z`;

    // Mid angle for percentage label outside slice
    const midAngle = startAngle + sliceAngle / 2;
    const midRad = (midAngle * Math.PI) / 180;
    const labelRadius = radius + 14;
    const lx = center + labelRadius * Math.cos(midRad);
    const ly = center + labelRadius * Math.sin(midRad);

    return {
      ...item,
      pathD,
      lx,
      ly,
    };
  });

  return (
    <div className="h-full flex-1 flex flex-col justify-between rounded-xl border border-zinc-700/80 bg-[#0e1320] p-4 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="pb-2.5 border-b border-zinc-800/80">
        <h3 className="text-xs font-semibold text-white tracking-tight">
          Attacks by Service <span className="text-zinc-400 font-normal">(24h)</span>
        </h3>
      </div>

      {/* Donut and Legend Flex Container */}
      <div className="my-2 flex-1 flex flex-row items-center justify-between gap-2 sm:gap-3 min-w-0">
        {/* Donut Chart SVG */}
        <div className="relative shrink-0 flex items-center justify-center">
          <svg
            viewBox={`0 0 ${size} ${size}`}
            className="w-32 h-32 sm:w-36 sm:h-36 select-none overflow-visible"
          >
            {slices.map((slice) => {
              const isHovered = hoveredId === slice.id;
              return (
                <path
                  key={slice.id}
                  d={slice.pathD}
                  fill={slice.color}
                  stroke="#0e1320"
                  strokeWidth="1.5"
                  opacity={hoveredId && !isHovered ? 0.35 : 1}
                  className="transition-all duration-200 cursor-pointer"
                  onMouseEnter={() => setHoveredId(slice.id)}
                  onMouseLeave={() => setHoveredId(null)}
                />
              );
            })}

            {/* Percentage labels outside slices */}
            {slices.map((slice) => {
              const isHovered = hoveredId === slice.id;
              return (
                <text
                  key={`lbl-${slice.id}`}
                  x={slice.lx}
                  y={slice.ly + 3}
                  textAnchor="middle"
                  fill={isHovered ? "#ffffff" : "#94a3b8"}
                  fontSize="7.5"
                  fontFamily="monospace"
                  fontWeight="600"
                  className="pointer-events-none"
                >
                  {slice.percentage}%
                </text>
              );
            })}
          </svg>

          {/* Center Text in Donut Hole */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="font-mono text-sm sm:text-base font-bold text-white tracking-tight">
              {hoveredId
                ? items.find((i) => i.id === hoveredId)?.attacks.toLocaleString()
                : total.toLocaleString()}
            </span>
            <span className="text-[8.5px] text-zinc-400 font-medium">
              {hoveredId ? items.find((i) => i.id === hoveredId)?.name : "Total Attacks"}
            </span>
          </div>
        </div>

        {/* Legend on the Right */}
        <div className="flex-1 min-w-0 space-y-1 font-mono text-[11px]">
          {items.map((item) => {
            const isHovered = hoveredId === item.id;
            return (
              <div
                key={item.id}
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
                className={`flex items-center justify-between px-1.5 py-0.5 rounded transition-colors cursor-pointer ${
                  isHovered ? "bg-zinc-800/60" : "hover:bg-zinc-800/30"
                }`}
              >
                {/* Left: Dot + Name */}
                <div className="flex items-center gap-1.5 min-w-0 pr-1">
                  <span
                    className="h-2 w-2 rounded-full shrink-0"
                    style={{ backgroundColor: item.color }}
                  />
                  <span
                    className={`font-sans text-xs truncate ${
                      isHovered ? "text-white font-semibold" : "text-zinc-300"
                    }`}
                  >
                    {item.name}
                  </span>
                </div>

                {/* Right: Count + % (shrink-0 guarantees no wrapping or cutting off!) */}
                <div className="flex items-center gap-2 shrink-0 text-right">
                  <span className="text-white font-semibold">{item.attacks.toLocaleString()}</span>
                  <span className="text-zinc-400 w-8 sm:w-9 text-right">{item.percentage}%</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
