"use client";

import React, { useState } from "react";
import { TENANT_TREND_POINTS } from "../../data/tenantData";

export const TenantTrendChart: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState<number>(8); // Oct 24 peak by default
  const points = TENANT_TREND_POINTS;

  const width = 420;
  const height = 180;
  const paddingLeft = 35;
  const paddingRight = 15;
  const paddingTop = 30;
  const paddingBottom = 25;

  const maxVal = 250;
  const plotWidth = width - paddingLeft - paddingRight;
  const plotHeight = height - paddingTop - paddingBottom;

  const coords = points.map((p, idx) => {
    const x = paddingLeft + (idx / (points.length - 1)) * plotWidth;
    const y = paddingTop + plotHeight - (p.volumeGb / maxVal) * plotHeight;
    return { ...p, x, y };
  });

  const lineD = coords.reduce((acc, curr, idx) => {
    return `${acc} ${idx === 0 ? "M" : "L"} ${curr.x.toFixed(1)} ${curr.y.toFixed(1)}`;
  }, "");

  const areaD = `${lineD} L ${coords[coords.length - 1].x} ${
    paddingTop + plotHeight
  } L ${coords[0].x} ${paddingTop + plotHeight} Z`;

  const activePoint = coords[activeIdx] || coords[8];

  return (
    <div className="rounded-xl border border-zinc-700/80 bg-[#0e1320] p-4.5 shadow-sm flex flex-col justify-between h-full relative">
      {/* Header with Peak Tooltip */}
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-xs font-semibold text-white tracking-tight">
            Data Contribution Trend
          </h3>
          <p className="text-[11px] text-zinc-400 mt-0.5">Data volume (GB)</p>
        </div>

        {/* Highlighted Tooltip Pill */}
        <div className="rounded-lg border border-sky-500/40 bg-sky-950/40 px-2.5 py-1 text-right shadow-sm">
          <div className="text-[9px] font-mono text-sky-400 uppercase">
            {activePoint.date}, 2026
          </div>
          <div className="font-mono text-xs font-bold text-white">{activePoint.volumeGb} GB</div>
        </div>
      </div>

      {/* SVG Chart */}
      <div className="my-1 flex-1 flex items-center justify-center">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto max-h-[170px] select-none">
          <defs>
            <linearGradient id="tenantAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Horizontal Gridlines */}
          {[0, 50, 100, 150, 200, 250].map((val) => {
            const y = paddingTop + plotHeight - (val / maxVal) * plotHeight;
            return (
              <g key={val}>
                <line
                  x1={paddingLeft}
                  y1={y}
                  x2={width - paddingRight}
                  y2={y}
                  stroke="#1c2436"
                  strokeWidth="1"
                  strokeDasharray="2,2"
                />
                <text
                  x={paddingLeft - 8}
                  y={y + 3}
                  textAnchor="end"
                  fill="#64748b"
                  fontSize="8"
                  fontFamily="monospace"
                >
                  {val}
                </text>
              </g>
            );
          })}

          {/* Gradient Area Fill */}
          <path d={areaD} fill="url(#tenantAreaGrad)" />

          {/* Trend Line */}
          <path
            d={lineD}
            fill="none"
            stroke="#38bdf8"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Interactive Points */}
          {coords.map((c, idx) => {
            const isActive = idx === activeIdx;
            return (
              <g key={c.date} className="cursor-pointer" onMouseEnter={() => setActiveIdx(idx)}>
                {isActive && <circle cx={c.x} cy={c.y} r="6" fill="#38bdf8" opacity="0.3" />}
                <circle
                  cx={c.x}
                  cy={c.y}
                  r={isActive ? "4" : "2.5"}
                  fill={isActive ? "#38bdf8" : "#0e1320"}
                  stroke="#38bdf8"
                  strokeWidth="1.5"
                />
              </g>
            );
          })}

          {/* X Axis Labels */}
          {["Oct 1", "Oct 7", "Oct 13", "Oct 19", "Oct 25", "Oct 30"].map((label, idx) => {
            const x = paddingLeft + (idx / 5) * plotWidth;
            return (
              <text
                key={label}
                x={x}
                y={height - 6}
                textAnchor="middle"
                fill="#64748b"
                fontSize="8.5"
                fontFamily="monospace"
              >
                {label}
              </text>
            );
          })}
        </svg>
      </div>
    </div>
  );
};
