"use client";

import React, { useState } from "react";
import { ArrowUpRight, Globe2, ShieldAlert } from "lucide-react";
import { useTelemetry } from "@/context/TelemetryContext";

export const GlobalAttackMap: React.FC = () => {
  const { hitCount, snapshot } = useTelemetry();
  const [hoveredContinent, setHoveredContinent] = useState<string | null>(null);

  const continentHits = snapshot?.continentHits || {};
  const totalAttacks = hitCount;

  // SVG world continent paths (curated dark vector projection)
  const rawNodes = [
    { id: "na", name: "North America", cx: 230, cy: 160 },
    { id: "sa", name: "South America", cx: 330, cy: 330 },
    { id: "eu", name: "Europe", cx: 495, cy: 140 },
    { id: "af", name: "Africa", cx: 505, cy: 270 },
    { id: "as", name: "Asia", cx: 695, cy: 175 },
    { id: "oc", name: "Oceania", cx: 805, cy: 350 },
  ];

  const maxContinentCount = Math.max(1, ...rawNodes.map((n) => continentHits[n.id] || 0));

  const mapNodes = rawNodes.map((node) => {
    const countNum = continentHits[node.id] || 0;
    const shareNum = totalAttacks > 0 ? (countNum / totalAttacks) * 100 : 0;
    const r =
      countNum === 0
        ? 8
        : Math.min(38, Math.max(12, Math.round(10 + (countNum / maxContinentCount) * 20)));
    const isHighest = countNum > 0 && countNum === maxContinentCount;

    return {
      ...node,
      count: countNum.toLocaleString(),
      countNum,
      share: `${shareNum.toFixed(1)}%`,
      r,
      isHighest,
    };
  });

  return (
    <div className="h-full flex-1 flex flex-col justify-between rounded-xl border border-zinc-800/80 bg-[#0e1320] p-5 shadow-sm">
      {/* Header */}
      <div className="flex items-start justify-between pb-3">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-base font-semibold text-white tracking-tight">
              Global Cyber Attacks
            </h2>
            <span className="inline-flex items-center rounded-full bg-rose-500/10 px-2 py-0.5 text-[10px] font-medium text-rose-400 border border-rose-500/20">
              <ShieldAlert className="mr-1 h-2.5 w-2.5" /> Live Hotspots
            </span>
          </div>
          <p className="mt-0.5 text-xs text-zinc-400">
            Live attack attempts across all honeypot services
          </p>
        </div>
        <a
          href="#attack-map"
          className="group inline-flex items-center gap-1 text-xs font-medium text-sky-400 hover:text-sky-300 transition-colors"
        >
          <span>Explore map</span>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>

      {/* SVG Map Container */}
      <div className="relative my-2 w-full rounded-lg border border-zinc-800/60 bg-[#0a0e18] p-3 overflow-hidden">
        {/* Subtle grid lines background */}
        <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:20px_20px] opacity-40 pointer-events-none" />

        <svg
          viewBox="0 0 960 460"
          className="w-full h-auto max-h-[340px] drop-shadow-md select-none"
        >
          <defs>
            {/* Radar gradient */}
            <radialGradient id="radarPulse" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.8" />
              <stop offset="60%" stopColor="#0284c7" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#0369a1" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="radarPeak" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.9" />
              <stop offset="60%" stopColor="#e11d48" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#be123c" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Latitude & Longitude Coordinate Lines */}
          <g stroke="#1a2436" strokeWidth="0.8" strokeDasharray="3 3">
            <line x1="40" y1="115" x2="920" y2="115" />
            <line x1="40" y1="230" x2="920" y2="230" />
            <line x1="40" y1="345" x2="920" y2="345" />
            <line x1="240" y1="40" x2="240" y2="420" />
            <line x1="480" y1="40" x2="480" y2="420" />
            <line x1="720" y1="40" x2="720" y2="420" />
          </g>

          {/* Continents Vectors (Stylized Dark Landmasses) */}
          <g fill="#162032" stroke="#24334d" strokeWidth="1">
            {/* North America */}
            <path d="M120,80 L180,60 L240,65 L290,90 L320,80 L350,110 L330,130 L270,140 L260,170 L280,200 L250,230 L220,200 L180,180 L150,140 L130,110 Z" />
            {/* Greenland */}
            <path d="M340,40 L400,35 L420,65 L370,85 L335,65 Z" />
            {/* South America */}
            <path d="M260,240 L310,240 L360,280 L370,330 L350,390 L320,430 L300,410 L290,340 L270,290 Z" />
            {/* Europe */}
            <path d="M440,90 L480,75 L520,80 L550,105 L540,140 L500,160 L460,150 L435,120 Z" />
            {/* United Kingdom / Ireland */}
            <path d="M430,95 L445,95 L440,115 L425,110 Z" />
            {/* Scandinavia */}
            <path d="M485,50 L520,45 L530,75 L495,85 Z" />
            {/* Africa */}
            <path d="M440,170 L510,165 L560,210 L580,260 L560,330 L520,380 L480,360 L450,280 L430,220 Z" />
            {/* Asia */}
            <path d="M540,85 L640,65 L760,75 L840,110 L870,160 L830,210 L780,220 L740,260 L690,270 L650,240 L600,210 L560,170 L550,120 Z" />
            {/* India subcontinent */}
            <path d="M660,210 L710,220 L690,280 L670,250 Z" />
            {/* Southeast Asia */}
            <path d="M740,250 L780,270 L790,300 L760,320 L730,290 Z" />
            {/* Japan */}
            <path d="M850,130 L870,140 L860,175 L840,160 Z" />
            {/* Australia */}
            <path d="M760,340 L830,330 L870,370 L850,420 L780,420 L750,380 Z" />
            {/* New Zealand */}
            <path d="M890,410 L905,415 L895,440 L880,430 Z" />
          </g>

          {/* Active Attack Hubs (Radar Concentric Rings) */}
          {mapNodes.map((node) => {
            const isHovered = hoveredContinent === node.id;
            const isPeak = node.isHighest;

            return (
              <g
                key={node.id}
                onMouseEnter={() => setHoveredContinent(node.id)}
                onMouseLeave={() => setHoveredContinent(null)}
                className="cursor-pointer transition-all duration-200"
              >
                {/* Outer radar ring */}
                <circle
                  cx={node.cx}
                  cy={node.cy}
                  r={node.r * 1.5}
                  fill="none"
                  stroke={isPeak ? "#f43f5e" : "#38bdf8"}
                  strokeWidth="1.2"
                  strokeOpacity="0.4"
                />

                {/* Medium glowing circle */}
                <circle
                  cx={node.cx}
                  cy={node.cy}
                  r={node.r}
                  fill={isPeak ? "url(#radarPeak)" : "url(#radarPulse)"}
                  stroke={isPeak ? "#fb7185" : "#38bdf8"}
                  strokeWidth={isHovered ? "2.5" : "1.5"}
                  className="transition-all duration-300"
                />

                {/* Inner solid focal dot */}
                <circle
                  cx={node.cx}
                  cy={node.cy}
                  r={isPeak ? 5 : 3.5}
                  fill={isPeak ? "#ffe4e6" : "#e0f2fe"}
                  stroke={isPeak ? "#e11d48" : "#0284c7"}
                  strokeWidth="1.5"
                />

                {/* Direct SVG Label Badge */}
                <g transform={`translate(${node.cx}, ${node.cy + node.r + 14})`}>
                  <rect
                    x="-42"
                    y="-10"
                    width="84"
                    height="18"
                    rx="4"
                    fill="#090d16"
                    fillOpacity="0.85"
                    stroke={isHovered ? (isPeak ? "#f43f5e" : "#38bdf8") : "#1e293b"}
                    strokeWidth="1"
                  />
                  <text
                    x="0"
                    y="3"
                    textAnchor="middle"
                    fill={isPeak ? "#fda4af" : "#cbd5e1"}
                    fontSize="9.5"
                    fontFamily="monospace"
                    fontWeight="600"
                  >
                    {node.count}
                  </text>
                </g>
              </g>
            );
          })}
        </svg>

        {/* Hover detail tooltip */}
        {hoveredContinent && (
          <div className="absolute top-4 right-4 rounded-lg border border-sky-500/30 bg-[#090d16]/95 px-3 py-2 text-xs text-zinc-300 shadow-xl backdrop-blur-md">
            {(() => {
              const item = mapNodes.find((m) => m.id === hoveredContinent);
              if (!item) return null;
              return (
                <div>
                  <div className="font-semibold text-white flex items-center gap-1.5">
                    <Globe2 className="h-3.5 w-3.5 text-sky-400" />
                    <span>{item.name}</span>
                  </div>
                  <div className="mt-1 flex items-baseline gap-2 font-mono">
                    <span className="text-sm font-bold text-sky-400">{item.count}</span>
                    <span className="text-[11px] text-zinc-400">({item.share} of total)</span>
                  </div>
                </div>
              );
            })()}
          </div>
        )}
      </div>

      {/* Continental Breakdown Bottom Strip */}
      <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 pt-2 border-t border-zinc-800/80">
        {mapNodes.map((continent) => {
          const isSelected = hoveredContinent === continent.id;
          const isHighest = continent.isHighest;

          return (
            <div
              key={continent.id}
              onMouseEnter={() => setHoveredContinent(continent.id)}
              onMouseLeave={() => setHoveredContinent(null)}
              className={`rounded-lg border px-3 py-2 transition-all cursor-pointer ${
                isSelected
                  ? "border-sky-500/60 bg-sky-950/20"
                  : isHighest
                    ? "border-rose-900/50 bg-rose-950/20"
                    : "border-zinc-800/60 bg-zinc-900/40 hover:bg-zinc-800/40"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium text-zinc-400 truncate">
                  {continent.name}
                </span>
                {isHighest && (
                  <span className="h-1.5 w-1.5 rounded-full bg-rose-500" title="Peak Region" />
                )}
              </div>
              <div className="mt-1 font-mono text-xs font-semibold text-white">
                {continent.count}
              </div>
            </div>
          );
        })}
      </div>

      {/* Legend Note */}
      <div className="mt-2.5 flex items-center justify-between text-[11px] text-zinc-500">
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-2 w-2 rounded-full bg-sky-400" />
          Circle size indicates attack volume
        </span>
        <span className="font-mono">Telemetry Nodes: Global Sensors Active</span>
      </div>
    </div>
  );
};
