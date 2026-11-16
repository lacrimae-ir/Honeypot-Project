"use client";

import React, { useState } from "react";
import { TENANT_SERVICE_CONTRIBUTIONS } from "../../data/tenantData";

export const TenantServiceDonut: React.FC = () => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const items = TENANT_SERVICE_CONTRIBUTIONS;

  // Compute SVG Donut Slices
  const size = 180;
  const center = size / 2;
  const radius = 62;
  const innerRadius = 42;

  const slices = items.map((item, idx) => {
    const prevPercentageSum = items.slice(0, idx).reduce((sum, curr) => sum + curr.percentage, 0);

    const startAngle = (prevPercentageSum / 100) * 360 - 90;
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

    const pathD = [
      `M ${x1} ${y1}`,
      `A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2}`,
      `L ${ix1} ${iy1}`,
      `A ${innerRadius} ${innerRadius} 0 ${largeArc} 0 ${ix2} ${iy2}`,
      "Z",
    ].join(" ");

    return {
      ...item,
      pathD,
    };
  });

  return (
    <div className="rounded-xl border border-zinc-700/80 bg-[#0e1320] p-4.5 shadow-sm flex flex-col justify-between h-full">
      {/* Card Header */}
      <div>
        <h3 className="text-xs font-semibold text-white tracking-tight">
          Service Contribution Overview
        </h3>
        <p className="text-[11px] text-zinc-400 mt-0.5">Data volume by honeypot service (top 8)</p>
      </div>

      {/* Donut and Legend Row */}
      <div className="my-2 flex-1 flex flex-row items-center justify-between gap-3 min-w-0">
        {/* SVG Donut */}
        <div className="relative shrink-0 flex items-center justify-center">
          <svg viewBox={`0 0 ${size} ${size}`} className="w-32 h-32 sm:w-36 sm:h-36 select-none">
            {slices.map((slice) => {
              const isHovered = hoveredId === slice.id;
              return (
                <path
                  key={slice.id}
                  d={slice.pathD}
                  fill={slice.color}
                  stroke="#0e1320"
                  strokeWidth="1.5"
                  opacity={hoveredId && !isHovered ? 0.4 : 1}
                  className="transition-all duration-200 cursor-pointer"
                  onMouseEnter={() => setHoveredId(slice.id)}
                  onMouseLeave={() => setHoveredId(null)}
                />
              );
            })}
          </svg>

          {/* Center Hole Text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="font-mono text-sm sm:text-base font-bold text-white tracking-tight">
              {hoveredId ? `${items.find((i) => i.id === hoveredId)?.volumeGb} GB` : "1.82 TB"}
            </span>
            <span className="text-[9px] text-zinc-400 font-medium">
              {hoveredId ? items.find((i) => i.id === hoveredId)?.name : "Total Data"}
            </span>
          </div>
        </div>

        {/* Legend List */}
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

                <div className="flex items-center gap-2 shrink-0 text-right">
                  <span className="text-white font-semibold">{item.volumeGb} GB</span>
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
