"use client";

import React, { useState } from "react";
import { useTelemetry } from "@/context/TelemetryContext";

export const AttackTrendByServiceChart: React.FC = () => {
  const { hitCount, snapshot } = useTelemetry();
  const [hoveredLine, setHoveredLine] = useState<string | null>(null);

  const series = snapshot?.serviceTrend7Days || [
    { date: "Oct 24", label: "Oct 24", ssh: 0, http: 0, rdp: 0, ftp: 0, telnet: 0, other: 0 },
    { date: "Oct 25", label: "Oct 25", ssh: 0, http: 0, rdp: 0, ftp: 0, telnet: 0, other: 0 },
    { date: "Oct 26", label: "Oct 26", ssh: 0, http: 0, rdp: 0, ftp: 0, telnet: 0, other: 0 },
    { date: "Oct 27", label: "Oct 27", ssh: 0, http: 0, rdp: 0, ftp: 0, telnet: 0, other: 0 },
    { date: "Oct 28", label: "Oct 28", ssh: 0, http: 0, rdp: 0, ftp: 0, telnet: 0, other: 0 },
    { date: "Oct 29", label: "Oct 29", ssh: 0, http: 0, rdp: 0, ftp: 0, telnet: 0, other: 0 },
    { date: "Oct 30", label: "Oct 30", ssh: 0, http: 0, rdp: 0, ftp: 0, telnet: 0, other: 0 },
  ];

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

  // Compute dynamic max value
  const allValues = series.flatMap((pt) => [pt.ssh, pt.http, pt.rdp, pt.ftp, pt.telnet, pt.other]);
  const highestVal = Math.max(...allValues, 0);
  const maxY = highestVal === 0 ? 10 : Math.max(10, Math.ceil(highestVal * 1.3));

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

  const formatTick = (val: number) => {
    if (val >= 1000) return `${Math.round(val / 1000)}K`;
    return String(Math.round(val));
  };

  const yTicks = [
    0,
    Math.round(maxY * 0.25),
    Math.round(maxY * 0.5),
    Math.round(maxY * 0.75),
    maxY,
  ];

  // Peak callout on today (Oct 30)
  const peakVal = hitCount.toLocaleString();

  return (
    <div className="h-full flex-1 flex flex-col justify-between rounded-xl border border-zinc-700/80 bg-[#0e1320] p-4 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between pb-2.5 border-b border-zinc-800/80">
        <h3 className="text-xs font-semibold text-white tracking-tight">
          Attack Trend by Service <span className="text-zinc-400 font-normal">(Last 7 Days)</span>
        </h3>
        <span className="rounded bg-sky-950/40 px-2 py-0.5 font-mono text-[11px] font-bold text-sky-400 border border-sky-800/40">
          {peakVal}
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
                  {formatTick(val)}
                </text>
              </g>
            );
          })}

          {/* Render each Service Line */}
          {lines.map((line) => {
            const isHovered = hoveredLine === line.key;
            const isDimmed = hoveredLine !== null && !isHovered;

            return (
              <path
                key={line.key}
                d={createLinePath(line.key)}
                fill="none"
                stroke={line.color}
                strokeWidth={isHovered ? 2.5 : 1.6}
                opacity={isDimmed ? 0.3 : 1}
                className="transition-all duration-300 cursor-pointer"
                onMouseEnter={() => setHoveredLine(line.key)}
                onMouseLeave={() => setHoveredLine(null)}
              />
            );
          })}

          {/* X axis labels */}
          {series.map((pt, i) => {
            const x = padLeft + (i / (series.length - 1)) * chartW;
            const isToday = i === series.length - 1;
            return (
              <text
                key={pt.date}
                x={x}
                y={height - 6}
                textAnchor="middle"
                fill={isToday ? "#e2e8f0" : "#64748b"}
                fontWeight={isToday ? "600" : "400"}
                fontSize="8.5"
                fontFamily="monospace"
              >
                {pt.label}
              </text>
            );
          })}

          {/* Vertex dot on highest line on today's point */}
          {hitCount > 0 && (
            <circle
              cx={padLeft + chartW}
              cy={padTop + chartH * (1 - highestVal / maxY)}
              r="3.5"
              fill="#38bdf8"
              stroke="#ffffff"
              strokeWidth="1.5"
              className="animate-pulse"
            />
          )}
        </svg>
      </div>

      {/* Legend */}
      <div className="pt-2 border-t border-zinc-800/80 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[10px] text-zinc-400">
        {lines.map((line) => (
          <div
            key={line.key}
            onMouseEnter={() => setHoveredLine(line.key)}
            onMouseLeave={() => setHoveredLine(null)}
            className={`flex items-center gap-1 cursor-pointer transition-opacity ${
              hoveredLine && hoveredLine !== line.key ? "opacity-35" : "opacity-100"
            }`}
          >
            <span
              className="h-1.5 w-1.5 rounded-full shrink-0"
              style={{ backgroundColor: line.color }}
            />
            <span>{line.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
