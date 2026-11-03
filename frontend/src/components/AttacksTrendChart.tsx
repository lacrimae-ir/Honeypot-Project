"use client";

import React, { useState } from "react";
import { TREND_DATA } from "../data/mockData";

export const AttacksTrendChart: React.FC = () => {
  const [hoveredPoint, setHoveredPoint] = useState<number | null>(null);

  // SVG dimensions
  const width = 500;
  const height = 240;
  const paddingLeft = 45;
  const paddingRight = 35;
  const paddingTop = 35;
  const paddingBottom = 35;

  const chartWidth = width - paddingLeft - paddingRight;
  const chartHeight = height - paddingTop - paddingBottom;

  // Scale calculations (max value ~300k to comfortably fit 284,732)
  const maxVal = 300000;
  const minVal = 0;

  const points = TREND_DATA.map((d, index) => {
    const x = paddingLeft + (index / (TREND_DATA.length - 1)) * chartWidth;
    const y = paddingTop + chartHeight - ((d.attacks - minVal) / (maxVal - minVal)) * chartHeight;
    return { ...d, x, y };
  });

  // Construct smooth SVG path using cubic bezier / cardinal spline
  const linePath = points.reduce((acc, point, i, arr) => {
    if (i === 0) return `M ${point.x},${point.y}`;
    const prev = arr[i - 1];
    const cpX1 = prev.x + (point.x - prev.x) / 2;
    const cpY1 = prev.y;
    const cpX2 = prev.x + (point.x - prev.x) / 2;
    const cpY2 = point.y;
    return `${acc} C ${cpX1},${cpY1} ${cpX2},${cpY2} ${point.x},${point.y}`;
  }, "");

  const areaPath = `${linePath} L ${points[points.length - 1].x},${
    paddingTop + chartHeight
  } L ${points[0].x},${paddingTop + chartHeight} Z`;

  const yTicks = [
    { value: 200000, label: "200k" },
    { value: 150000, label: "150k" },
    { value: 100000, label: "100k" },
    { value: 50000, label: "50k" },
    { value: 0, label: "0" },
  ];

  const peakPoint = points[points.length - 1]; // Oct 30

  return (
    <div className="flex flex-col justify-between rounded-xl border border-zinc-800/80 bg-[#0e1320] p-5 shadow-sm">
      <div>
        {/* Header */}
        <div className="pb-3">
          <h2 className="text-base font-semibold text-white tracking-tight">Attacks Trend</h2>
          <p className="mt-0.5 text-xs text-zinc-400">Attack volume over the last 7 days</p>
        </div>

        {/* SVG Chart */}
        <div className="relative mt-2 select-none">
          <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto overflow-visible">
            <defs>
              <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.45" />
                <stop offset="70%" stopColor="#0284c7" stopOpacity="0.1" />
                <stop offset="100%" stopColor="#0369a1" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="70%" stopColor="#0ea5e9" />
                <stop offset="100%" stopColor="#60a5fa" />
              </linearGradient>
            </defs>

            {/* Horizontal Grid lines & Y-axis labels */}
            {yTicks.map((tick) => {
              const y =
                paddingTop +
                chartHeight -
                ((tick.value - minVal) / (maxVal - minVal)) * chartHeight;
              return (
                <g key={tick.label}>
                  <line
                    x1={paddingLeft}
                    y1={y}
                    x2={width - paddingRight}
                    y2={y}
                    stroke="#1e293b"
                    strokeWidth="0.8"
                    strokeDasharray="4 4"
                  />
                  <text
                    x={paddingLeft - 8}
                    y={y + 3.5}
                    textAnchor="end"
                    fill="#64748b"
                    fontSize="10"
                    fontFamily="monospace"
                  >
                    {tick.label}
                  </text>
                </g>
              );
            })}

            {/* Gradient Area Fill */}
            <path d={areaPath} fill="url(#areaGradient)" />

            {/* Primary Glowing Line */}
            <path
              d={linePath}
              fill="none"
              stroke="url(#lineGradient)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Data Points */}
            {points.map((pt, i) => {
              const isHovered = hoveredPoint === i;
              const isPeak = pt.isPeak;

              return (
                <g key={pt.date} className="cursor-pointer">
                  {/* Invisible hit target */}
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r="12"
                    fill="transparent"
                    onMouseEnter={() => setHoveredPoint(i)}
                    onMouseLeave={() => setHoveredPoint(null)}
                  />

                  {/* Visual dot */}
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={isPeak ? 4.5 : isHovered ? 4 : 3}
                    fill={isPeak ? "#f43f5e" : "#0284c7"}
                    stroke={isPeak ? "#fff" : "#38bdf8"}
                    strokeWidth="2"
                    className="transition-all"
                  />

                  {/* X Axis Labels */}
                  <text
                    x={pt.x}
                    y={paddingTop + chartHeight + 18}
                    textAnchor="middle"
                    fill={isPeak || isHovered ? "#e2e8f0" : "#64748b"}
                    fontWeight={isPeak ? "600" : "400"}
                    fontSize="9.5"
                  >
                    {pt.label}
                  </text>
                </g>
              );
            })}

            {/* Peak Callout Bubble (Oct 30 -> 284,732) */}
            <g
              transform={`translate(${peakPoint.x - 36}, ${peakPoint.y - 28})`}
              className="drop-shadow-lg"
            >
              <rect
                x="0"
                y="0"
                width="72"
                height="22"
                rx="5"
                fill="#0f172a"
                stroke="#38bdf8"
                strokeWidth="1.2"
              />
              <text
                x="36"
                y="14"
                textAnchor="middle"
                fill="#ffffff"
                fontSize="11"
                fontFamily="monospace"
                fontWeight="700"
              >
                284,732
              </text>
              {/* Pointer triangle */}
              <polygon points="32,22 40,22 36,26" fill="#0f172a" stroke="#38bdf8" strokeWidth="1" />
            </g>
          </svg>
        </div>
      </div>

      {/* Legend & Meta */}
      <div className="mt-4 pt-3 border-t border-zinc-800/70 flex items-center justify-between text-[11px] text-zinc-500">
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-sky-400" />
          Total observed attack attempts
        </span>
        <span className="font-mono text-emerald-400 font-medium">Spike Detected</span>
      </div>
    </div>
  );
};
