"use client";

import React, { useState } from "react";
import { useTelemetry } from "@/context/TelemetryContext";
import { Calendar, ChevronDown } from "lucide-react";

export const TenantReportTrendsChart: React.FC = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const { snapshot } = useTelemetry();

  const trends = snapshot?.reports?.reportTrends || [
    { date: "2026-10-01", label: "Oct 1", count: 0 },
    { date: "2026-10-04", label: "Oct 4", count: 0 },
    { date: "2026-10-07", label: "Oct 7", count: 0 },
    { date: "2026-10-10", label: "Oct 10", count: 0 },
    { date: "2026-10-13", label: "Oct 13", count: 0 },
    { date: "2026-10-16", label: "Oct 16", count: 0 },
    { date: "2026-10-19", label: "Oct 19", count: 0 },
    { date: "2026-10-22", label: "Oct 22", count: 0 },
    { date: "2026-10-25", label: "Oct 25", count: 0 },
    { date: "2026-10-28", label: "Oct 28", count: 0 },
    { date: "2026-10-30", label: "Oct 30", count: 0 },
  ];

  const width = 500;
  const height = 240;
  const paddingLeft = 32;
  const paddingRight = 20;
  const paddingTop = 24;
  const paddingBottom = 28;

  const chartWidth = width - paddingLeft - paddingRight;
  const chartHeight = height - paddingTop - paddingBottom;

  const highestCount = Math.max(...trends.map((t) => t.count), 0);
  const maxVal = Math.max(5, Math.ceil(highestCount * 1.3));
  const minVal = 0;

  const points = trends.map((d, index) => {
    const x = paddingLeft + (index / (trends.length - 1)) * chartWidth;
    const y = paddingTop + chartHeight - ((d.count - minVal) / (maxVal - minVal)) * chartHeight;
    return { ...d, x, y };
  });

  const linePath = points
    .map((point, i) => (i === 0 ? `M ${point.x},${point.y}` : `L ${point.x},${point.y}`))
    .join(" ");

  const areaPath = `${linePath} L ${points[points.length - 1].x},${
    paddingTop + chartHeight
  } L ${points[0].x},${paddingTop + chartHeight} Z`;

  const yTicks = [
    { value: maxVal, label: String(maxVal) },
    { value: Math.round(maxVal * 0.75), label: String(Math.round(maxVal * 0.75)) },
    { value: Math.round(maxVal * 0.5), label: String(Math.round(maxVal * 0.5)) },
    { value: Math.round(maxVal * 0.25), label: String(Math.round(maxVal * 0.25)) },
    { value: 0, label: "0" },
  ];

  const peakPoint = points[points.length - 1]; // Oct 30
  const hoveredPoint = hoveredIndex !== null ? points[hoveredIndex] : null;

  return (
    <div className="flex flex-col justify-between rounded-xl border border-zinc-800/80 bg-[#0e1320] p-5 shadow-sm h-full">
      <div>
        {/* Header */}
        <div className="flex items-center justify-between pb-2">
          <div>
            <h2 className="text-base font-semibold text-white tracking-tight">Report Trends</h2>
            <p className="mt-0.5 text-xs text-zinc-400">
              Number of reports generated over the last 30 days
            </p>
          </div>
          <div className="flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900/80 px-2.5 py-1 text-xs text-zinc-300">
            <Calendar className="h-3 w-3 text-sky-400" />
            <span>Last 30 Days</span>
            <ChevronDown className="h-3 w-3 text-zinc-400" />
          </div>
        </div>

        {/* SVG Chart */}
        <div className="relative mt-3 select-none">
          <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto overflow-visible block">
            <defs>
              <linearGradient id="tenantTrendArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.32" />
                <stop offset="65%" stopColor="#0284c7" stopOpacity="0.08" />
                <stop offset="100%" stopColor="#0284c7" stopOpacity="0" />
              </linearGradient>

              <linearGradient id="tenantTrendLine" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="50%" stopColor="#0ea5e9" />
                <stop offset="100%" stopColor="#60a5fa" />
              </linearGradient>
            </defs>

            {/* Horizontal Gridlines & Y-axis numbers */}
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
                    strokeDasharray={tick.value === 0 ? "none" : "3 3"}
                  />
                  <text
                    x={paddingLeft - 8}
                    y={y + 3.5}
                    textAnchor="end"
                    fill="#64748b"
                    fontSize="9.5"
                    fontFamily="monospace"
                  >
                    {tick.label}
                  </text>
                </g>
              );
            })}

            {/* Area Fill */}
            <path d={areaPath} fill="url(#tenantTrendArea)" />

            {/* Glowing Line */}
            <path
              d={linePath}
              fill="none"
              stroke="url(#tenantTrendLine)"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Vertex Dots & X Axis Labels */}
            {points.map((pt, i) => {
              const isHovered = hoveredIndex === i;
              const isPeak = i === points.length - 1;

              return (
                <g key={pt.date} className="cursor-pointer">
                  {/* Hit Target */}
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r="12"
                    fill="transparent"
                    onMouseEnter={() => setHoveredIndex(i)}
                    onMouseLeave={() => setHoveredIndex(null)}
                  />

                  {/* Dot */}
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={isPeak ? 4.5 : isHovered ? 4 : 2.5}
                    fill={isPeak ? "#38bdf8" : "#0284c7"}
                    stroke={isPeak || isHovered ? "#ffffff" : "#38bdf8"}
                    strokeWidth={isPeak || isHovered ? 1.8 : 1}
                    className="transition-all"
                  />

                  {/* X Label */}
                  <text
                    x={pt.x}
                    y={paddingTop + chartHeight + 16}
                    textAnchor="middle"
                    fill={isHovered || isPeak ? "#e2e8f0" : "#64748b"}
                    fontWeight={isPeak ? "600" : "400"}
                    fontSize="9"
                    fontFamily="sans-serif"
                  >
                    {pt.label}
                  </text>
                </g>
              );
            })}

            {/* Hover Tooltip */}
            {hoveredPoint && (
              <g
                transform={`translate(${Math.max(
                  paddingLeft,
                  Math.min(hoveredPoint.x - 32, width - paddingRight - 64)
                )}, ${Math.max(6, hoveredPoint.y - 24)})`}
              >
                <rect
                  x="0"
                  y="0"
                  width="64"
                  height="18"
                  rx="4"
                  fill="#090d16"
                  stroke="#38bdf8"
                  strokeWidth="0.9"
                />
                <text
                  x="32"
                  y="12.5"
                  textAnchor="middle"
                  fill="#e0f2fe"
                  fontSize="9.5"
                  fontFamily="monospace"
                  fontWeight="600"
                >
                  {hoveredPoint.count} reports
                </text>
              </g>
            )}
          </svg>
        </div>
      </div>

      {/* Footer / Meta */}
      <div className="mt-4 pt-3 border-t border-zinc-800/70 flex items-center justify-between text-[11px] text-zinc-500 font-mono">
        <span>Current Month Aggregation</span>
        <span className="text-sky-400 font-semibold">Peak: {peakPoint.count} Reports</span>
      </div>
    </div>
  );
};
