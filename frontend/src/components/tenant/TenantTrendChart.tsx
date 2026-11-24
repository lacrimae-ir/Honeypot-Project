"use client";

import React, { useState } from "react";
import { useTelemetry } from "@/context/TelemetryContext";

interface TrendPoint {
  date: string;
  volumeGb: number;
  isPeak?: boolean;
}

export const TenantTrendChart: React.FC = () => {
  const { snapshot } = useTelemetry();
  const [activeIdx, setActiveIdx] = useState<number>(10); // Oct 30 (today) by default

  const currentVolume = snapshot ? snapshot.totalDataGb : 0;

  // 11 points starting from 0 baseline
  const points: TrendPoint[] = [
    { date: "Oct 1", volumeGb: 0 },
    { date: "Oct 4", volumeGb: 0 },
    { date: "Oct 7", volumeGb: 0 },
    { date: "Oct 10", volumeGb: 0 },
    { date: "Oct 13", volumeGb: 0 },
    { date: "Oct 16", volumeGb: 0 },
    { date: "Oct 19", volumeGb: 0 },
    { date: "Oct 22", volumeGb: 0 },
    { date: "Oct 25", volumeGb: 0 },
    { date: "Oct 28", volumeGb: Number((currentVolume * 0.4).toFixed(2)) },
    { date: "Oct 30", volumeGb: currentVolume, isPeak: currentVolume > 0 },
  ];

  const width = 420;
  const height = 180;
  const paddingLeft = 35;
  const paddingRight = 15;
  const paddingTop = 30;
  const paddingBottom = 25;

  const highestVol = Math.max(...points.map((p) => p.volumeGb), 0);
  const maxVal = highestVol > 0 ? Math.ceil(highestVol * 1.3) : 10;
  const plotWidth = width - paddingLeft - paddingRight;
  const plotHeight = height - paddingTop - paddingBottom;

  const coords = points.map((p, idx) => {
    const x = paddingLeft + (idx / Math.max(points.length - 1, 1)) * plotWidth;
    const y = paddingTop + plotHeight - (p.volumeGb / maxVal) * plotHeight;
    return { ...p, x, y };
  });

  const lineD = coords.reduce((acc, curr, idx) => {
    return `${acc} ${idx === 0 ? "M" : "L"} ${curr.x.toFixed(1)} ${curr.y.toFixed(1)}`;
  }, "");

  const areaD = `${lineD} L ${coords[coords.length - 1].x} ${
    paddingTop + plotHeight
  } L ${coords[0].x} ${paddingTop + plotHeight} Z`;

  const activePoint = coords[activeIdx] || coords[coords.length - 1];

  const gridTicks = [
    0,
    Math.round(maxVal * 0.25),
    Math.round(maxVal * 0.5),
    Math.round(maxVal * 0.75),
    maxVal,
  ];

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
          {gridTicks.map((val) => {
            const y = paddingTop + plotHeight - (val / maxVal) * plotHeight;
            return (
              <g key={`grid-${val}`}>
                <line
                  x1={paddingLeft}
                  y1={y}
                  x2={width - paddingRight}
                  y2={y}
                  stroke="#1e293b"
                  strokeWidth="0.8"
                  strokeDasharray="2 2"
                />
                <text
                  x={paddingLeft - 6}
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

          {/* Area Fill */}
          <path d={areaD} fill="url(#tenantAreaGrad)" />

          {/* Line Stroke */}
          <path d={lineD} fill="none" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />

          {/* Points & Interactive Nodes */}
          {coords.map((pt, idx) => {
            const isActive = activeIdx === idx;
            return (
              <g key={pt.date}>
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={isActive ? 4 : 2.5}
                  fill={isActive ? "#38bdf8" : "#0e1320"}
                  stroke="#38bdf8"
                  strokeWidth={isActive ? 2 : 1.5}
                />
                {/* X-axis Labels */}
                <text
                  x={pt.x}
                  y={height - 6}
                  textAnchor="middle"
                  fill={isActive ? "#38bdf8" : "#64748b"}
                  fontSize="7.5"
                  fontFamily="monospace"
                >
                  {pt.date}
                </text>

                {/* Invisible hover area */}
                <rect
                  x={pt.x - plotWidth / (points.length * 2)}
                  y={paddingTop}
                  width={plotWidth / points.length}
                  height={plotHeight}
                  fill="transparent"
                  className="cursor-pointer"
                  onMouseEnter={() => setActiveIdx(idx)}
                />
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
};
