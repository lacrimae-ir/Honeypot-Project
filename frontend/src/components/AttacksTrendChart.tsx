"use client";

import React, { useState, useRef, useEffect } from "react";
import { TREND_DATA } from "../data/mockData";

export const AttacksTrendChart: React.FC = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Dynamic responsive dimensions that fill 100% of the available card height and width
  const [dimensions, setDimensions] = useState({ width: 450, height: 340 });

  useEffect(() => {
    if (!containerRef.current) return;

    const updateSize = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          setDimensions({
            width: Math.round(rect.width),
            height: Math.round(rect.height),
          });
        }
      }
    };

    updateSize();

    const ro = new ResizeObserver(() => {
      updateSize();
    });

    ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, []);

  const paddingLeft = 45;
  const paddingRight = 25;
  const paddingTop = 30;
  const paddingBottom = 28;

  const chartWidth = Math.max(100, dimensions.width - paddingLeft - paddingRight);
  const chartHeight = Math.max(100, dimensions.height - paddingTop - paddingBottom);

  // Scale: 0 to 200k spanning 100% of the vertical chart height
  const maxVal = 200000;
  const minVal = 0;

  const points = TREND_DATA.map((d, index) => {
    const x = paddingLeft + (index / (TREND_DATA.length - 1)) * chartWidth;
    const y = paddingTop + chartHeight - ((d.attacks - minVal) / (maxVal - minVal)) * chartHeight;
    return { ...d, x, y };
  });

  // Polyline matching reference image 2
  const linePath = points
    .map((point, i) => (i === 0 ? `M ${point.x},${point.y}` : `L ${point.x},${point.y}`))
    .join(" ");

  const areaPath = `${linePath} L ${points[points.length - 1].x},${
    paddingTop + chartHeight
  } L ${points[0].x},${paddingTop + chartHeight} Z`;

  // Y-axis grid ticks spanning 100% of the chart area vertically (zero empty space)
  const yTicks = [
    { value: 200000, label: "200k" },
    { value: 150000, label: "150k" },
    { value: 100000, label: "100k" },
    { value: 50000, label: "50k" },
    { value: 0, label: "0" },
  ];

  const peakPoint = points[points.length - 1]; // Oct 30

  // Position for the peak pill callout (284,732)
  const pillWidth = 64;
  const pillHeight = 20;
  const pillX = Math.min(peakPoint.x - pillWidth / 2, dimensions.width - paddingRight - pillWidth);
  const pillY = Math.max(8, peakPoint.y - 26);

  const hoveredPoint = hoveredIndex !== null ? points[hoveredIndex] : null;

  return (
    <div className="flex flex-col rounded-xl border border-zinc-800/80 bg-[#0e1320] p-5 shadow-sm h-full">
      {/* Header */}
      <div className="pb-1 shrink-0">
        <h2 className="text-base font-semibold text-white tracking-tight">Attacks Trend</h2>
        <p className="mt-0.5 text-xs text-zinc-400">Attack volume over the last 7 days</p>
      </div>

      {/* Responsive Chart Container - Fills all available height between Header & Legend */}
      <div ref={containerRef} className="flex-1 w-full min-h-[260px] relative select-none mt-2">
        <svg
          viewBox={`0 0 ${dimensions.width} ${dimensions.height}`}
          className="absolute inset-0 w-full h-full overflow-visible block"
          preserveAspectRatio="none"
        >
          <defs>
            {/* Soft Cyber Gradient Fill */}
            <linearGradient id="attacksAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.25" />
              <stop offset="65%" stopColor="#0284c7" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#0369a1" stopOpacity="0" />
            </linearGradient>

            {/* Vibrant Sky Cyber Line Gradient */}
            <linearGradient id="attacksLineGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="50%" stopColor="#0ea5e9" />
              <stop offset="100%" stopColor="#38bdf8" />
            </linearGradient>
          </defs>

          {/* Horizontal Grid lines & Y-axis labels evenly distributed from top to bottom */}
          {yTicks.map((tick) => {
            const y =
              paddingTop + chartHeight - ((tick.value - minVal) / (maxVal - minVal)) * chartHeight;

            return (
              <g key={tick.label}>
                <line
                  x1={paddingLeft}
                  y1={y}
                  x2={dimensions.width - paddingRight}
                  y2={y}
                  stroke="#1e293b"
                  strokeWidth="0.85"
                />
                <text
                  x={paddingLeft - 9}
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

          {/* Gradient Area Fill under the polyline */}
          <path d={areaPath} fill="url(#attacksAreaGrad)" />

          {/* Straight Polylines with slightly rounded joints */}
          <path
            d={linePath}
            fill="none"
            stroke="url(#attacksLineGrad)"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Data Points & X-Axis Labels */}
          {points.map((pt, i) => {
            const isHovered = hoveredIndex === i;
            const isPeak = pt.isPeak;

            return (
              <g key={pt.date} className="cursor-pointer">
                {/* Generous hover hit target */}
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r="14"
                  fill="transparent"
                  onMouseEnter={() => setHoveredIndex(i)}
                  onMouseLeave={() => setHoveredIndex(null)}
                />

                {/* Vertex Dot */}
                {isPeak ? (
                  <g>
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r="7"
                      fill="none"
                      stroke="#38bdf8"
                      strokeWidth="1.2"
                      opacity="0.5"
                    />
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r="4"
                      fill="#38bdf8"
                      stroke="#ffffff"
                      strokeWidth="1.8"
                    />
                  </g>
                ) : (
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={isHovered ? 4 : 2.5}
                    fill={isHovered ? "#38bdf8" : "#0284c7"}
                    stroke={isHovered ? "#ffffff" : "#38bdf8"}
                    strokeWidth={isHovered ? 1.5 : 1}
                    className="transition-all duration-150"
                  />
                )}

                {/* X Axis Labels */}
                <text
                  x={pt.x}
                  y={paddingTop + chartHeight + 17}
                  textAnchor="middle"
                  fill={isPeak ? "#e2e8f0" : isHovered ? "#38bdf8" : "#64748b"}
                  fontWeight={isPeak ? "600" : "400"}
                  fontSize="9.5"
                >
                  {pt.label}
                </text>
              </g>
            );
          })}

          {/* Oct 30 Peak Callout Badge (Pill with 284,732) */}
          <g transform={`translate(${pillX}, ${pillY})`}>
            <rect
              x="0"
              y="0"
              width={pillWidth}
              height={pillHeight}
              rx="4"
              fill="#101a2d"
              stroke="#38bdf8"
              strokeWidth="1.2"
            />
            <text
              x={pillWidth / 2}
              y={pillHeight / 2 + 3.5}
              textAnchor="middle"
              fill="#e0f2fe"
              fontSize="10.5"
              fontFamily="monospace"
              fontWeight="700"
            >
              {peakPoint.callout || "284,732"}
            </text>
          </g>

          {/* Interactive Tooltip on Hover */}
          {hoveredPoint && !hoveredPoint.isPeak && (
            <g
              transform={`translate(${Math.max(
                paddingLeft,
                Math.min(hoveredPoint.x - 36, dimensions.width - paddingRight - 72)
              )}, ${Math.max(paddingTop, hoveredPoint.y - 28)})`}
            >
              <rect
                x="0"
                y="0"
                width="72"
                height="20"
                rx="4"
                fill="#090d16"
                stroke="#64748b"
                strokeWidth="0.8"
              />
              <text
                x="36"
                y="13.5"
                textAnchor="middle"
                fill="#e2e8f0"
                fontSize="9.5"
                fontFamily="monospace"
              >
                {hoveredPoint.attacks.toLocaleString()}
              </text>
            </g>
          )}
        </svg>
      </div>

      {/* Legend at the bottom - immediately below chart with clean spacing matching image 2 */}
      <div className="mt-3 shrink-0 flex items-center gap-2 text-xs text-zinc-400">
        <span className="h-2 w-2 rounded-full bg-sky-400 shrink-0" />
        <span>Total observed attack attempts</span>
      </div>
    </div>
  );
};
