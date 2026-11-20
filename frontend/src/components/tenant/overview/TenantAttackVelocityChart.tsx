"use client";

import React, { useState } from "react";
import { TrendingUp, ShieldCheck, Zap } from "lucide-react";
import { useTelemetry } from "@/context/TelemetryContext";

interface DataPoint {
  date: string;
  total: number;
  ssh: number;
  http: number;
  other: number;
  isLive?: boolean;
}

const DEFAULT_ATTACK_TREND_DATA: DataPoint[] = [
  { date: "Oct 1", total: 42, ssh: 22, http: 14, other: 6 },
  { date: "Oct 4", total: 68, ssh: 35, http: 22, other: 11 },
  { date: "Oct 7", total: 95, ssh: 48, http: 32, other: 15 },
  { date: "Oct 10", total: 84, ssh: 42, http: 28, other: 14 },
  { date: "Oct 13", total: 118, ssh: 60, http: 38, other: 20 },
  { date: "Oct 16", total: 142, ssh: 74, http: 46, other: 22 },
  { date: "Oct 19", total: 125, ssh: 64, http: 41, other: 20 },
  { date: "Oct 22", total: 175, ssh: 92, http: 55, other: 28 },
  { date: "Oct 24", total: 248, ssh: 130, http: 82, other: 36 },
  { date: "Oct 27", total: 195, ssh: 104, http: 62, other: 29 },
  { date: "Live Now", total: 215, ssh: 112, http: 70, other: 33, isLive: true },
];

export const TenantAttackVelocityChart: React.FC = () => {
  const { snapshot, lastAttack, hitCount } = useTelemetry();
  const [filter, setFilter] = useState<"total" | "ssh" | "http">("total");
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const rawTrend = snapshot?.velocityTrend?.length
    ? snapshot.velocityTrend
    : DEFAULT_ATTACK_TREND_DATA;

  // Selected or default active point (defaults to the live point when hits occur)
  const selectedIdx = activeIdx !== null ? activeIdx : rawTrend.length - 1;

  const width = 560;
  const height = 210;
  const paddingLeft = 40;
  const paddingRight = 20;
  const paddingTop = 32;
  const paddingBottom = 28;

  // Dynamic maximum value so scale adjusts if traffic surges
  const highestTotal = Math.max(...rawTrend.map((p) => p.total));
  const maxVal = Math.max(260, highestTotal + 20);
  const plotWidth = width - paddingLeft - paddingRight;
  const plotHeight = height - paddingTop - paddingBottom;

  const coords = rawTrend.map((p, idx) => {
    const val = filter === "total" ? p.total : filter === "ssh" ? p.ssh : p.http;
    const x = paddingLeft + (idx / (rawTrend.length - 1)) * plotWidth;
    const y = paddingTop + plotHeight - (val / maxVal) * plotHeight;
    return { ...p, val, x, y };
  });

  const lineD = coords.reduce((acc, curr, idx) => {
    return `${acc} ${idx === 0 ? "M" : "L"} ${curr.x.toFixed(1)} ${curr.y.toFixed(1)}`;
  }, "");

  const areaD = `${lineD} L ${coords[coords.length - 1].x} ${
    paddingTop + plotHeight
  } L ${coords[0].x} ${paddingTop + plotHeight} Z`;

  const activePoint = coords[selectedIdx] || coords[coords.length - 1];

  return (
    <div className="rounded-xl border border-zinc-800/80 bg-[#0e1320] p-5 shadow-sm flex flex-col justify-between h-full relative">
      {/* Top Header & Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-sky-400" />
            <h3 className="text-sm font-semibold text-white tracking-tight">
              Threat Ingress Velocity & Trajectory
            </h3>
            {hitCount > 0 && (
              <span className="flex items-center gap-1 text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 animate-pulse">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
                Live Ingest Active
              </span>
            )}
          </div>
          <p className="text-[11px] text-zinc-400 mt-0.5">
            Daily intercepted attack volume (thousands of events) · Real-time telemetry
          </p>
        </div>

        {/* Filter Pills & Peak Badge */}
        <div className="flex items-center gap-2">
          <div className="flex items-center rounded-lg border border-zinc-700/80 bg-zinc-900/80 p-0.5 text-xs">
            <button
              type="button"
              onClick={() => setFilter("total")}
              className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer ${
                filter === "total"
                  ? "bg-sky-500 text-zinc-950 font-semibold"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              All Trajectory
            </button>
            <button
              type="button"
              onClick={() => setFilter("ssh")}
              className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer ${
                filter === "ssh"
                  ? "bg-indigo-500 text-white font-semibold"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              SSH (22)
            </button>
            <button
              type="button"
              onClick={() => setFilter("http")}
              className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer ${
                filter === "http"
                  ? "bg-emerald-500 text-zinc-950 font-semibold"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              HTTP (80/443)
            </button>
          </div>

          {/* Active tooltip badge */}
          <div className="hidden sm:block rounded-lg border border-sky-500/40 bg-sky-950/40 px-2.5 py-1 text-right">
            <div className="text-[9px] font-mono text-sky-400 uppercase flex items-center justify-end gap-1">
              {activePoint.isLive && <Zap className="h-2.5 w-2.5 text-emerald-400" />}
              {activePoint.date}
            </div>
            <div className="font-mono text-xs font-bold text-white">
              {activePoint.val}K events{" "}
              {activePoint.isLive && hitCount > 0 && (
                <span className="text-emerald-400 text-[10px]">(+{hitCount} hits)</span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* SVG Canvas with dynamic curve */}
      <div className="my-2 flex-1 flex items-center justify-center">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto max-h-[190px] select-none">
          <defs>
            <linearGradient id="velocityAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="0%"
                stopColor={filter === "ssh" ? "#818cf8" : filter === "http" ? "#34d399" : "#38bdf8"}
                stopOpacity="0.32"
              />
              <stop
                offset="100%"
                stopColor={filter === "ssh" ? "#818cf8" : filter === "http" ? "#34d399" : "#38bdf8"}
                stopOpacity="0.0"
              />
            </linearGradient>
          </defs>

          {/* Horizontal Gridlines */}
          {[0, 60, 120, 180, 240].map((val) => {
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
                  {val}K
                </text>
              </g>
            );
          })}

          {/* Area Fill */}
          <path d={areaD} fill="url(#velocityAreaGrad)" className="transition-all duration-300" />

          {/* Trend Line */}
          <path
            d={lineD}
            fill="none"
            stroke={filter === "ssh" ? "#818cf8" : filter === "http" ? "#34d399" : "#38bdf8"}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-all duration-300"
          />

          {/* Points */}
          {coords.map((pt, idx) => {
            const isHovered = selectedIdx === idx;
            const isLivePoint = pt.isLive || idx === coords.length - 1;

            return (
              <g key={pt.date} onClick={() => setActiveIdx(idx)} className="cursor-pointer">
                {/* Radar ping on live point when new attack arrives */}
                {isLivePoint && hitCount > 0 && (
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r="12"
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="1.5"
                    className="animate-ping"
                  />
                )}

                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={isHovered ? 5.5 : isLivePoint ? 4.5 : 3.5}
                  fill={isHovered || isLivePoint ? "#38bdf8" : "#0e1320"}
                  stroke={filter === "ssh" ? "#818cf8" : filter === "http" ? "#34d399" : "#38bdf8"}
                  strokeWidth={isHovered || isLivePoint ? 2.5 : 2}
                  className="transition-all duration-300"
                />
                {/* Date Label */}
                <text
                  x={pt.x}
                  y={paddingTop + plotHeight + 15}
                  textAnchor="middle"
                  fill={isHovered || isLivePoint ? "#ffffff" : "#64748b"}
                  fontSize="8"
                  fontFamily="monospace"
                  fontWeight={isLivePoint ? "bold" : "normal"}
                >
                  {pt.date}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Footer Info Strip */}
      <div className="flex items-center justify-between text-[11px] text-zinc-400 pt-2 border-t border-zinc-800/60 font-mono">
        <span className="flex items-center gap-1.5">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
          <span>
            {hitCount > 0
              ? `Live stream reacting · Intercepted ${lastAttack?.service || "traffic"} on ${lastAttack?.targetNode || "sensors"}`
              : "Automated anomaly threshold: Normal"}
          </span>
        </span>
        <span className="text-zinc-500">
          Peak attack surge: <strong className="text-sky-400">Oct 24 (+112%)</strong>
        </span>
      </div>
    </div>
  );
};
