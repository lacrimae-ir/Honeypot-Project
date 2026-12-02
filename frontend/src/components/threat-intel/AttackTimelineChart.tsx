"use client";

import React, { useState } from "react";
import { useTelemetry } from "@/context/TelemetryContext";

export const AttackTimelineChart: React.FC = () => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const { snapshot, hitCount } = useTelemetry();

  const rawSeries = snapshot?.threatIntel?.attackTimeline || [
    { date: "Oct 24", label: "Oct 24", bruteForce: 0, malware: 0, c2: 0, ddos: 0, other: 0 },
    { date: "Oct 25", label: "Oct 25", bruteForce: 0, malware: 0, c2: 0, ddos: 0, other: 0 },
    { date: "Oct 26", label: "Oct 26", bruteForce: 0, malware: 0, c2: 0, ddos: 0, other: 0 },
    { date: "Oct 27", label: "Oct 27", bruteForce: 0, malware: 0, c2: 0, ddos: 0, other: 0 },
    { date: "Oct 28", label: "Oct 28", bruteForce: 0, malware: 0, c2: 0, ddos: 0, other: 0 },
    { date: "Oct 29", label: "Oct 29", bruteForce: 0, malware: 0, c2: 0, ddos: 0, other: 0 },
    { date: "Oct 30", label: "Oct 30", bruteForce: 0, malware: 0, c2: 0, ddos: 0, other: 0 },
  ];

  // Live session totals (located on latest point Oct 30)
  const latestPoint = rawSeries[rawSeries.length - 1] || {
    bruteForce: 0,
    malware: 0,
    c2: 0,
    ddos: 0,
    other: 0,
  };

  // Smooth 7-day wave distribution factors scaled proportionally from live simulator attacks
  // Keeps strict 0 baseline when hitCount === 0, and displays full 7-day stacked ribbon when active
  const dayProfiles = [
    { bf: 0.56, mal: 0.62, c2: 0.52, ddos: 0.55, oth: 0.6 }, // Oct 24
    { bf: 0.88, mal: 0.92, c2: 0.78, ddos: 0.85, oth: 0.9 }, // Oct 25 (peak 1)
    { bf: 0.48, mal: 0.76, c2: 0.68, ddos: 0.6, oth: 0.72 }, // Oct 26 (dip 1)
    { bf: 0.74, mal: 0.82, c2: 0.74, ddos: 0.78, oth: 0.8 }, // Oct 27
    { bf: 1.08, mal: 0.96, c2: 0.88, ddos: 0.95, oth: 0.88 }, // Oct 28 (peak 2)
    { bf: 0.68, mal: 0.84, c2: 0.95, ddos: 0.78, oth: 0.76 }, // Oct 29 (dip 2)
    { bf: 1.0, mal: 1.0, c2: 1.0, ddos: 1.0, oth: 1.0 }, // Oct 30 (exact live count)
  ];

  const series = rawSeries.map((pt, idx) => {
    if (hitCount === 0) return pt;
    const hasPriorData = pt.bruteForce + pt.malware + pt.c2 + pt.ddos + pt.other > 0;
    if (hasPriorData || idx === rawSeries.length - 1) return pt;

    const w = dayProfiles[idx] || dayProfiles[6];
    return {
      ...pt,
      bruteForce: Number((latestPoint.bruteForce * w.bf).toFixed(2)),
      malware: Number((latestPoint.malware * w.mal).toFixed(2)),
      c2: Number((latestPoint.c2 * w.c2).toFixed(2)),
      ddos: Number((latestPoint.ddos * w.ddos).toFixed(2)),
      other: Number((latestPoint.other * w.oth).toFixed(2)),
    };
  });

  // Colors matching the reference Attack Timeline stacked area chart
  const categories = [
    { key: "bruteForce", label: "Brute Force", dotColor: "#3b82f6", fillColor: "#4f86f7" },
    { key: "malware", label: "Malware", dotColor: "#8b5cf6", fillColor: "#9a8be6" },
    { key: "c2", label: "C2", dotColor: "#e11d48", fillColor: "#cf8da3" },
    { key: "ddos", label: "DDoS", dotColor: "#eab308", fillColor: "#d6b877" },
    { key: "other", label: "Other", dotColor: "#14b8a6", fillColor: "#75b6b0" },
  ] as const;

  const width = 760;
  const height = 225;
  const padLeft = 36;
  const padRight = 16;
  const padTop = 12;
  const padBottom = 28;

  const chartW = width - padLeft - padRight;
  const chartH = height - padTop - padBottom;
  const highestVal = Math.max(
    ...series.map((pt) => pt.bruteForce + pt.malware + pt.c2 + pt.ddos + pt.other),
    0
  );
  const maxY = highestVal > 0 ? Math.max(4, Math.ceil(highestVal * 1.25)) : 10;

  // Calculate cumulative values for stacking (from bottom to top)
  const stackedData = series.map((pt, i) => {
    const x = padLeft + (i / Math.max(series.length - 1, 1)) * chartW;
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
      total: Math.round(v5),
      yVals: [y0, y1, y2, y3, y4, y5],
    };
  });

  // Generate SVG area path between layer bottom and top
  const createAreaPath = (topLayerIdx: number, bottomLayerIdx: number) => {
    const topPoints = stackedData.map(
      (d) => `${d.x.toFixed(1)},${d.yVals[topLayerIdx].toFixed(1)}`
    );
    const bottomPoints = [...stackedData]
      .reverse()
      .map((d) => `${d.x.toFixed(1)},${d.yVals[bottomLayerIdx].toFixed(1)}`);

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
      <div>
        {/* Title & Subtitle */}
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-semibold text-white tracking-tight">Attack Timeline</h2>
            <p className="mt-0.5 text-xs text-zinc-400">Key threat trends over the last 7 days</p>
          </div>
          {hitCount > 0 && (
            <span className="font-mono text-[10px] font-semibold px-2 py-0.5 rounded bg-sky-500/10 text-sky-400 border border-sky-500/20">
              {Math.round(highestVal)} peak
            </span>
          )}
        </div>

        {/* Legend Left-Aligned Under Subtitle (matching reference layout) */}
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] text-zinc-400">
          {categories.map((cat) => (
            <span key={cat.key} className="inline-flex items-center gap-1.5">
              <span
                className="h-2 w-2 rounded-full shrink-0"
                style={{ backgroundColor: cat.dotColor }}
              />
              <span>{cat.label}</span>
            </span>
          ))}
        </div>

        {/* Stacked Area SVG Chart */}
        <div className="relative mt-4 w-full">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="w-full h-auto max-h-[220px] select-none overflow-visible"
          >
            {/* Stacked Areas (Bottom to Top: Brute Force -> Malware -> C2 -> DDoS -> Other) */}
            <path d={createAreaPath(1, 0)} fill={categories[0].fillColor} fillOpacity="0.88" />
            <path d={createAreaPath(2, 1)} fill={categories[1].fillColor} fillOpacity="0.86" />
            <path d={createAreaPath(3, 2)} fill={categories[2].fillColor} fillOpacity="0.86" />
            <path d={createAreaPath(4, 3)} fill={categories[3].fillColor} fillOpacity="0.86" />
            <path d={createAreaPath(5, 4)} fill={categories[4].fillColor} fillOpacity="0.86" />

            {/* Clean Horizontal Grid Lines (matching reference horizontal separators) */}
            {yTicks.map((val, idx) => {
              const y = padTop + chartH * (1 - val / maxY);
              return (
                <g key={`ytick-${val}-${idx}`}>
                  <line
                    x1={padLeft}
                    y1={y}
                    x2={width - padRight}
                    y2={y}
                    stroke="#ffffff"
                    strokeOpacity={val === 0 ? "0.14" : "0.08"}
                    strokeWidth="1"
                  />
                  <text
                    x={padLeft - 8}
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

            {/* X-axis dates */}
            {stackedData.map((d, idx) => (
              <text
                key={d.date}
                x={d.x}
                y={height - 6}
                textAnchor="middle"
                fill={hoveredIdx === idx ? "#60a5fa" : "#94a3b8"}
                fontSize="10.5"
                fontWeight={hoveredIdx === idx ? "600" : "400"}
                className="transition-colors font-mono"
              >
                {d.label}
              </text>
            ))}

            {/* Hover vertical guide & point */}
            {hoveredIdx !== null && (
              <g>
                <line
                  x1={stackedData[hoveredIdx].x}
                  y1={padTop}
                  x2={stackedData[hoveredIdx].x}
                  y2={padTop + chartH}
                  stroke="#60a5fa"
                  strokeWidth="1"
                  strokeDasharray="2 2"
                />
                <circle
                  cx={stackedData[hoveredIdx].x}
                  cy={stackedData[hoveredIdx].yVals[5]}
                  r="4"
                  fill="#ffffff"
                  stroke="#3b82f6"
                  strokeWidth="2"
                />
              </g>
            )}

            {/* Interactive invisible hover columns */}
            {stackedData.map((d, idx) => (
              <rect
                key={`hover-${d.date}`}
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
                <span className="text-blue-400">
                  {stackedData[hoveredIdx].total.toLocaleString()} total
                </span>
              </div>
              <div className="mt-1.5 space-y-1 text-[11px] font-mono">
                <div className="flex justify-between gap-3 text-blue-400">
                  <span>Brute Force:</span>
                  <span>{Math.round(stackedData[hoveredIdx].bruteForce).toLocaleString()}</span>
                </div>
                <div className="flex justify-between gap-3 text-violet-400">
                  <span>Malware:</span>
                  <span>{Math.round(stackedData[hoveredIdx].malware).toLocaleString()}</span>
                </div>
                <div className="flex justify-between gap-3 text-rose-400">
                  <span>C2:</span>
                  <span>{Math.round(stackedData[hoveredIdx].c2).toLocaleString()}</span>
                </div>
                <div className="flex justify-between gap-3 text-amber-400">
                  <span>DDoS:</span>
                  <span>{Math.round(stackedData[hoveredIdx].ddos).toLocaleString()}</span>
                </div>
                <div className="flex justify-between gap-3 text-teal-400">
                  <span>Other:</span>
                  <span>{Math.round(stackedData[hoveredIdx].other).toLocaleString()}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
