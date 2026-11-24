"use client";

import React, { useState } from "react";
import { useTelemetry } from "@/context/TelemetryContext";

export const AttackTimelineChart: React.FC = () => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const { snapshot } = useTelemetry();

  const series = snapshot?.threatIntel?.attackTimeline || [
    { date: "Oct 24", label: "Oct 24", bruteForce: 0, malware: 0, c2: 0, ddos: 0, other: 0 },
    { date: "Oct 25", label: "Oct 25", bruteForce: 0, malware: 0, c2: 0, ddos: 0, other: 0 },
    { date: "Oct 26", label: "Oct 26", bruteForce: 0, malware: 0, c2: 0, ddos: 0, other: 0 },
    { date: "Oct 27", label: "Oct 27", bruteForce: 0, malware: 0, c2: 0, ddos: 0, other: 0 },
    { date: "Oct 28", label: "Oct 28", bruteForce: 0, malware: 0, c2: 0, ddos: 0, other: 0 },
    { date: "Oct 29", label: "Oct 29", bruteForce: 0, malware: 0, c2: 0, ddos: 0, other: 0 },
    { date: "Oct 30", label: "Oct 30", bruteForce: 0, malware: 0, c2: 0, ddos: 0, other: 0 },
  ];

  const categories = [
    { key: "bruteForce", label: "Brute Force", color: "#38bdf8", fill: "url(#gradBF)" },
    { key: "malware", label: "Malware", color: "#2dd4bf", fill: "url(#gradMal)" },
    { key: "c2", label: "C2", color: "#fbbf24", fill: "url(#gradC2)" },
    { key: "ddos", label: "DDoS", color: "#f43f5e", fill: "url(#gradDDoS)" },
    { key: "other", label: "Other", color: "#c084fc", fill: "url(#gradOther)" },
  ] as const;

  const width = 760;
  const height = 240;
  const padLeft = 45;
  const padRight = 20;
  const padTop = 15;
  const padBottom = 30;

  const chartW = width - padLeft - padRight;
  const chartH = height - padTop - padBottom;
  const highestVal = Math.max(
    ...series.map((pt) => pt.bruteForce + pt.malware + pt.c2 + pt.ddos + pt.other),
    0
  );
  const maxY = Math.max(10, Math.ceil(highestVal * 1.3));

  // Calculate cumulative values for stacking (from bottom to top)
  const stackedData = series.map((pt, i) => {
    const x = padLeft + (i / (series.length - 1)) * chartW;
    const v1 = pt.bruteForce;
    const v2 = v1 + pt.malware;
    const v3 = v2 + pt.c2;
    const v4 = v3 + pt.ddos;
    const v5 = v4 + pt.other;

    const y0 = padTop + chartH;
    const y1 = padTop + chartH * (1 - v1 / maxY);
    const y2 = padTop + chartH * (1 - v2 / maxY);
    const y3 = padTop + chartH * (1 - v3 / maxY);
    const y4 = padTop + chartH * (1 - v4 / maxY);
    const y5 = padTop + chartH * (1 - v5 / maxY);

    return {
      ...pt,
      x,
      total: v5,
      yVals: [y0, y1, y2, y3, y4, y5],
    };
  });

  // Generate SVG area path between layer A (bottom) and layer B (top)
  const createAreaPath = (topLayerIdx: number, bottomLayerIdx: number) => {
    const topPoints = stackedData.map((d) => `${d.x},${d.yVals[topLayerIdx]}`);
    const bottomPoints = [...stackedData].reverse().map((d) => `${d.x},${d.yVals[bottomLayerIdx]}`);

    return `M ${topPoints.join(" L ")} L ${bottomPoints.join(" L ")} Z`;
  };

  const yTicks = [
    0,
    Math.round(maxY * 0.25),
    Math.round(maxY * 0.5),
    Math.round(maxY * 0.75),
    maxY,
  ];

  return (
    <div className="h-full flex-1 flex flex-col justify-between rounded-xl border border-zinc-800/80 bg-[#0e1320] p-5 shadow-sm">
      {/* Header */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-2">
          <div className="flex items-center gap-2.5">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-semibold text-white tracking-tight">
                  Attack Timeline
                </h2>
                {highestVal > 0 && (
                  <span className="font-mono text-[10px] font-semibold px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                    {highestVal} peak
                  </span>
                )}
              </div>
              <p className="mt-0.5 text-xs text-zinc-400">Key threat trends over the last 7 days</p>
            </div>
          </div>

          {/* Legend Items */}
          <div className="flex flex-wrap items-center gap-3 text-[11px] text-zinc-400">
            {categories.map((cat) => (
              <span key={cat.key} className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: cat.color }} />
                <span>{cat.label}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Stacked Area SVG Chart */}
        <div className="relative mt-3 w-full">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="w-full h-auto max-h-[220px] select-none overflow-visible"
          >
            <defs>
              <linearGradient id="gradBF" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#0284c7" stopOpacity="0.5" />
              </linearGradient>
              <linearGradient id="gradMal" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2dd4bf" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#0d9488" stopOpacity="0.55" />
              </linearGradient>
              <linearGradient id="gradC2" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#d97706" stopOpacity="0.6" />
              </linearGradient>
              <linearGradient id="gradDDoS" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#e11d48" stopOpacity="0.6" />
              </linearGradient>
              <linearGradient id="gradOther" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#c084fc" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#9333ea" stopOpacity="0.55" />
              </linearGradient>
            </defs>

            {/* Horizontal Grid lines & Y-axis labels */}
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
                    strokeWidth="1"
                    strokeDasharray={val === 0 ? "none" : "3 3"}
                  />
                  <text
                    x={padLeft - 10}
                    y={y + 3.5}
                    textAnchor="end"
                    fill="#64748b"
                    fontSize="10"
                    fontFamily="monospace"
                  >
                    {val === 0 ? "0" : val >= 1000 ? `${(val / 1000).toFixed(0)}k` : String(val)}
                  </text>
                </g>
              );
            })}

            {/* Stacked Areas (Render from top down: Other -> DDoS -> C2 -> Malware -> BruteForce) */}
            <path d={createAreaPath(5, 4)} fill="url(#gradOther)" opacity="0.85" />
            <path d={createAreaPath(4, 3)} fill="url(#gradDDoS)" opacity="0.85" />
            <path d={createAreaPath(3, 2)} fill="url(#gradC2)" opacity="0.85" />
            <path d={createAreaPath(2, 1)} fill="url(#gradMal)" opacity="0.85" />
            <path d={createAreaPath(1, 0)} fill="url(#gradBF)" opacity="0.85" />

            {/* Top outline stroke */}
            <path
              d={`M ${stackedData.map((d) => `${d.x},${d.yVals[5]}`).join(" L ")}`}
              fill="none"
              stroke="#e2e8f0"
              strokeWidth="1.5"
              strokeOpacity="0.5"
            />

            {/* X-axis dates */}
            {stackedData.map((d, idx) => (
              <text
                key={d.date}
                x={d.x}
                y={height - 6}
                textAnchor="middle"
                fill={hoveredIdx === idx ? "#38bdf8" : "#94a3b8"}
                fontSize="10.5"
                fontWeight={hoveredIdx === idx ? "600" : "400"}
                className="transition-colors font-mono"
              >
                {d.label}
              </text>
            ))}

            {/* Hover guideline and dots */}
            {hoveredIdx !== null && (
              <g>
                <line
                  x1={stackedData[hoveredIdx].x}
                  y1={padTop}
                  x2={stackedData[hoveredIdx].x}
                  y2={padTop + chartH}
                  stroke="#38bdf8"
                  strokeWidth="1"
                  strokeDasharray="2 2"
                />
                <circle
                  cx={stackedData[hoveredIdx].x}
                  cy={stackedData[hoveredIdx].yVals[5]}
                  r="4"
                  fill="#ffffff"
                  stroke="#38bdf8"
                  strokeWidth="2"
                />
              </g>
            )}

            {/* Interactive invisible hover columns */}
            {stackedData.map((d, idx) => (
              <rect
                key={d.date}
                x={d.x - chartW / (series.length * 2)}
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

          {/* Hover breakdown tooltip */}
          {hoveredIdx !== null && (
            <div
              className="absolute pointer-events-none z-30 rounded-lg border border-zinc-700/80 bg-[#090d16]/95 px-3 py-2 text-xs shadow-xl backdrop-blur-md"
              style={{
                left: `${(stackedData[hoveredIdx].x / width) * 100}%`,
                top: "10%",
                transform: "translateX(-50%)",
              }}
            >
              <div className="font-semibold text-white border-b border-zinc-800 pb-1 flex justify-between gap-4 font-mono">
                <span>{stackedData[hoveredIdx].date}</span>
                <span className="text-sky-400">
                  {stackedData[hoveredIdx].total.toLocaleString()} total
                </span>
              </div>
              <div className="mt-1.5 space-y-1 text-[11px] font-mono">
                <div className="flex justify-between gap-3 text-sky-400">
                  <span>Brute Force:</span>
                  <span>{stackedData[hoveredIdx].bruteForce.toLocaleString()}</span>
                </div>
                <div className="flex justify-between gap-3 text-teal-400">
                  <span>Malware:</span>
                  <span>{stackedData[hoveredIdx].malware.toLocaleString()}</span>
                </div>
                <div className="flex justify-between gap-3 text-amber-400">
                  <span>C2:</span>
                  <span>{stackedData[hoveredIdx].c2.toLocaleString()}</span>
                </div>
                <div className="flex justify-between gap-3 text-rose-400">
                  <span>DDoS:</span>
                  <span>{stackedData[hoveredIdx].ddos.toLocaleString()}</span>
                </div>
                <div className="flex justify-between gap-3 text-purple-400">
                  <span>Other:</span>
                  <span>{stackedData[hoveredIdx].other.toLocaleString()}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
