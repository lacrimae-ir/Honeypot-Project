"use client";

import React, { useState } from "react";
import { SERVICE_TREND_7DAYS } from "../../data/serviceOverviewData";

export const AttackTrendByServiceChart: React.FC = () => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const series = SERVICE_TREND_7DAYS;
  const lines = [
    { key: "ssh", label: "SSH", color: "#38bdf8" },
    { key: "http", label: "HTTP/HTTPS", color: "#f97316" },
    { key: "rdp", label: "RDP", color: "#a855f7" },
    { key: "ftp", label: "FTP", color: "#f43f5e" },
    { key: "telnet", label: "Telnet", color: "#10b981" },
    { key: "other", label: "Other", color: "#64748b" },
  ] as const;

  const width = 420;
  const height = 230;
  const padLeft = 40;
  const padRight = 16;
  const padTop = 18;
  const padBottom = 26;

  const chartW = width - padLeft - padRight;
  const chartH = height - padTop - padBottom;
  const maxY = 100000;

  const createLinePath = (key: keyof (typeof series)[0]) => {
    const points = series.map((pt, i) => {
      const val = typeof pt[key] === "number" ? (pt[key] as number) : 0;
      const x = padLeft + (i / (series.length - 1)) * chartW;
      const y = padTop + chartH * (1 - val / maxY);
      return { x, y };
    });

    return points.reduce((acc, curr, idx, arr) => {
      if (idx === 0) return `M ${curr.x} ${curr.y}`;
      const prev = arr[idx - 1];
      const cp1x = prev.x + (curr.x - prev.x) / 2;
      const cp1y = prev.y;
      const cp2x = prev.x + (curr.x - prev.x) / 2;
      const cp2y = curr.y;
      return `${acc} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${curr.x} ${curr.y}`;
    }, "");
  };

  const yTicks = [0, 20000, 40000, 60000, 80000, 100000];

  return (
    <div className="h-full flex-1 flex flex-col justify-between rounded-xl border border-zinc-700/80 bg-[#0e1320] p-4 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between pb-2.5 border-b border-zinc-800/80">
        <h3 className="text-xs font-semibold text-white tracking-tight">
          Attack Trend by Service <span className="text-zinc-400 font-normal">(Last 7 Days)</span>
        </h3>
        <span className="rounded bg-sky-950/40 px-2 py-0.5 font-mono text-[11px] font-bold text-sky-400 border border-sky-800/40">
          64,775
        </span>
      </div>

      {/* SVG Multi-Line Chart */}
      <div className="relative mt-2 flex-1 w-full flex items-center justify-center">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto max-h-[195px] select-none overflow-visible"
        >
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

          {/* Render each Service Line */}
          {lines.map((line) => (
            <path
              key={line.key}
              d={createLinePath(line.key)}
              fill="none"
              stroke={line.color}
              strokeWidth="2"
              strokeLinecap="round"
              opacity="0.9"
            />
          ))}

          {/* Peak point marker on SSH (last point) */}
          <circle
            cx={padLeft + chartW}
            cy={padTop + chartH * (1 - 64775 / maxY)}
            r="4.5"
            fill="#38bdf8"
            stroke="#ffffff"
            strokeWidth="2"
          />

          {/* X axis dates */}
          {series.map((pt, i) => {
            const x = padLeft + (i / (series.length - 1)) * chartW;
            const isHovered = hoveredIdx === i;
            return (
              <text
                key={pt.date}
                x={x}
                y={height - 6}
                textAnchor="middle"
                fill={isHovered ? "#38bdf8" : "#64748b"}
                fontSize="8.5"
                fontFamily="monospace"
                className="transition-colors"
              >
                {pt.label}
              </text>
            );
          })}

          {/* Guideline on hover */}
          {hoveredIdx !== null && (
            <line
              x1={padLeft + (hoveredIdx / (series.length - 1)) * chartW}
              y1={padTop}
              x2={padLeft + (hoveredIdx / (series.length - 1)) * chartW}
              y2={padTop + chartH}
              stroke="#38bdf8"
              strokeWidth="1"
              strokeDasharray="2 2"
            />
          )}

          {/* Invisible hover areas */}
          {series.map((pt, i) => {
            const x = padLeft + (i / (series.length - 1)) * chartW;
            return (
              <rect
                key={pt.date}
                x={x - chartW / (series.length * 2)}
                y={padTop}
                width={chartW / series.length}
                height={chartH}
                fill="transparent"
                className="cursor-pointer"
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
              />
            );
          })}
        </svg>

        {/* Hover Tooltip Breakdown */}
        {hoveredIdx !== null && (
          <div
            className="absolute pointer-events-none z-30 rounded-lg border border-zinc-700/80 bg-[#090d16]/95 px-3 py-2 text-[10px] font-mono shadow-xl backdrop-blur-md text-white"
            style={{
              left: `${((padLeft + (hoveredIdx / (series.length - 1)) * chartW) / width) * 100}%`,
              top: "10%",
              transform: "translateX(-50%)",
            }}
          >
            <div className="font-semibold border-b border-zinc-800 pb-1 text-sky-400">
              {series[hoveredIdx].date}
            </div>
            <div className="mt-1 space-y-0.5">
              <div className="flex justify-between gap-3 text-sky-400">
                <span>SSH:</span>
                <span>{series[hoveredIdx].ssh.toLocaleString()}</span>
              </div>
              <div className="flex justify-between gap-3 text-orange-400">
                <span>HTTP:</span>
                <span>{series[hoveredIdx].http.toLocaleString()}</span>
              </div>
              <div className="flex justify-between gap-3 text-purple-400">
                <span>RDP:</span>
                <span>{series[hoveredIdx].rdp.toLocaleString()}</span>
              </div>
              <div className="flex justify-between gap-3 text-rose-400">
                <span>FTP:</span>
                <span>{series[hoveredIdx].ftp.toLocaleString()}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Legend */}
      <div className="mt-3 pt-2.5 border-t border-zinc-800/80 flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono text-zinc-400">
        {lines.map((l) => (
          <span key={l.key} className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: l.color }} />
            <span>{l.label}</span>
          </span>
        ))}
      </div>
    </div>
  );
};
