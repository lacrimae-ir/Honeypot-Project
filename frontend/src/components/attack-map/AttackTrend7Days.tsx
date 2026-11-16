"use client";

import React, { useState } from "react";
import { TrendingUp } from "lucide-react";
import { ATTACK_TREND_7DAYS } from "../../data/attackMapData";

export const AttackTrend7Days: React.FC = () => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const series = ATTACK_TREND_7DAYS;
  const width = 380;
  const height = 210;
  const padLeft = 40;
  const padRight = 16;
  const padTop = 16;
  const padBottom = 26;

  const chartW = width - padLeft - padRight;
  const chartH = height - padTop - padBottom;
  const maxY = 300000;

  const points = series.map((pt, i) => {
    const x = padLeft + (i / (series.length - 1)) * chartW;
    const y = padTop + chartH * (1 - pt.attacks / maxY);
    return { ...pt, x, y };
  });

  const pathD = points.reduce((acc, curr, idx, arr) => {
    if (idx === 0) return `M ${curr.x} ${curr.y}`;
    const prev = arr[idx - 1];
    const cp1x = prev.x + (curr.x - prev.x) / 2;
    const cp1y = prev.y;
    const cp2x = prev.x + (curr.x - prev.x) / 2;
    const cp2y = curr.y;
    return `${acc} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${curr.x} ${curr.y}`;
  }, "");

  const areaD = `${pathD} L ${points[points.length - 1].x} ${
    padTop + chartH
  } L ${points[0].x} ${padTop + chartH} Z`;

  const yTicks = [0, 50000, 100000, 150000, 200000, 250000, 300000];

  return (
    <div className="h-full flex-1 flex flex-col justify-between rounded-xl border border-zinc-700/80 bg-[#0e1320] p-4.5 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-zinc-800/80">
        <div className="flex items-center gap-2">
          <TrendingUp className="h-4 w-4 text-sky-400" />
          <h3 className="text-xs font-semibold text-white tracking-tight">
            Attack Trend <span className="text-zinc-400 font-normal">(Last 7 Days)</span>
          </h3>
        </div>
        <span className="rounded bg-sky-950/40 px-2 py-0.5 font-mono text-[11px] font-bold text-sky-400 border border-sky-800/40">
          284,732
        </span>
      </div>

      {/* SVG Chart */}
      <div className="relative mt-2 flex-1 w-full flex items-center justify-center">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto max-h-[175px] select-none overflow-visible"
        >
          <defs>
            <linearGradient id="trendFillGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#0284c7" stopOpacity="0.02" />
            </linearGradient>
          </defs>

          {/* Grid lines and Y labels */}
          {yTicks.map((val) => {
            const y = padTop + chartH * (1 - val / maxY);
            return (
              <g key={val}>
                <line
                  x1={padLeft}
                  y1={y}
                  x2={width - padRight}
                  y2={y}
                  stroke="#1e293b"
                  strokeWidth="0.8"
                  strokeDasharray="2 2"
                />
                <text
                  x={padLeft - 6}
                  y={y + 3}
                  textAnchor="end"
                  fill="#64748b"
                  fontSize="8.5"
                  fontFamily="monospace"
                >
                  {val === 0 ? "0" : `${val / 1000}K`}
                </text>
              </g>
            );
          })}

          {/* Shaded Area */}
          <path d={areaD} fill="url(#trendFillGrad)" />

          {/* Main Line */}
          <path d={pathD} fill="none" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />

          {/* Points */}
          {points.map((pt, idx) => {
            const isHovered = hoveredIdx === idx;
            return (
              <g key={pt.date}>
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={isHovered ? 4.5 : 3}
                  fill="#0e1320"
                  stroke="#38bdf8"
                  strokeWidth={isHovered ? 2.5 : 1.5}
                />
                {/* X labels */}
                <text
                  x={pt.x}
                  y={height - 6}
                  textAnchor="middle"
                  fill={isHovered ? "#38bdf8" : "#64748b"}
                  fontSize="8.5"
                  fontFamily="monospace"
                  className="transition-colors"
                >
                  {pt.label}
                </text>
              </g>
            );
          })}

          {/* Invisible hover regions */}
          {points.map((pt, idx) => (
            <rect
              key={pt.date}
              x={pt.x - chartW / (series.length * 2)}
              y={padTop}
              width={chartW / series.length}
              height={chartH}
              fill="transparent"
              className="cursor-pointer"
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
            />
          ))}
        </svg>

        {/* Hover Tooltip */}
        {hoveredIdx !== null && (
          <div
            className="absolute pointer-events-none z-20 rounded-md border border-zinc-700/80 bg-[#090d16]/95 px-2 py-1 text-[10px] font-mono shadow-xl backdrop-blur-md text-white"
            style={{
              left: `${(points[hoveredIdx].x / width) * 100}%`,
              top: `${(points[hoveredIdx].y / height) * 100 - 20}%`,
              transform: "translate(-50%, -100%)",
            }}
          >
            <div className="font-semibold text-sky-400">
              {points[hoveredIdx].attacks.toLocaleString()}
            </div>
            <div className="text-[9px] text-zinc-400">{points[hoveredIdx].label}</div>
          </div>
        )}
      </div>
    </div>
  );
};
