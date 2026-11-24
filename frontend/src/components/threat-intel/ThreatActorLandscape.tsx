"use client";

import React, { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { useTelemetry } from "@/context/TelemetryContext";

export const ThreatActorLandscape: React.FC = () => {
  const [hoveredCountry, setHoveredCountry] = useState<string | null>(null);
  const { snapshot } = useTelemetry();

  const countryAttacks = snapshot?.threatIntel?.countryAttacks || {};
  const topCountries = snapshot?.threatIntel?.topThreatCountries || [
    { code: "US", name: "United States", attacks: 0, percentage: 0 },
    { code: "CN", name: "China", attacks: 0, percentage: 0 },
    { code: "DE", name: "Germany", attacks: 0, percentage: 0 },
    { code: "IN", name: "India", attacks: 0, percentage: 0 },
    { code: "RU", name: "Russia", attacks: 0, percentage: 0 },
  ];

  // Map nodes corresponding to top threat actors & activity
  const hotspotDefs = [
    { code: "US", name: "United States", cx: 220, cy: 160 },
    { code: "CN", name: "China", cx: 720, cy: 175 },
    { code: "DE", name: "Germany", cx: 485, cy: 125 },
    { code: "IN", name: "India", cx: 665, cy: 220 },
    { code: "RU", name: "Russia", cx: 640, cy: 105 },
    { code: "BR", name: "Brazil", cx: 330, cy: 330 },
    { code: "ID", name: "Indonesia", cx: 775, cy: 285 },
  ];

  const mapHotspots = hotspotDefs.map((def) => {
    const attacks = countryAttacks[def.code] || 0;
    const r = attacks === 0 ? 0 : Math.min(22, 6 + Math.sqrt(attacks) * 3.5);
    return {
      ...def,
      attacks: attacks.toLocaleString(),
      rawAttacks: attacks,
      r,
    };
  });

  return (
    <div className="h-full flex-1 flex flex-col justify-between rounded-xl border border-zinc-800/80 bg-[#0e1320] p-5 shadow-sm">
      {/* Header */}
      <div className="flex items-start justify-between pb-3">
        <div>
          <h2 className="text-base font-semibold text-white tracking-tight">
            Threat Actor Landscape
          </h2>
          <p className="mt-0.5 text-xs text-zinc-400">Top sources by observed malicious activity</p>
        </div>
        <a
          href="#landscape-map"
          className="group inline-flex items-center gap-1 text-xs font-medium text-sky-400 hover:text-sky-300 transition-colors"
        >
          <span>Explore map</span>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>

      {/* Main Grid: Left World Map + Right Top 5 Countries */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 my-2 flex-1 items-center">
        {/* Left Map Container */}
        <div className="md:col-span-7 relative w-full rounded-lg border border-zinc-800/60 bg-[#0a0e18] p-3 flex flex-col justify-between overflow-hidden">
          {/* Subtle grid pattern */}
          <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:18px_18px] opacity-30 pointer-events-none" />

          <svg
            viewBox="0 0 920 440"
            className="w-full h-auto max-h-[260px] drop-shadow-md select-none"
          >
            <defs>
              <radialGradient id="threatGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.8" />
                <stop offset="60%" stopColor="#0284c7" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#0369a1" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="threatActive" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.9" />
                <stop offset="60%" stopColor="#e11d48" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#be123c" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Latitude / Longitude lines */}
            <g stroke="#1a2436" strokeWidth="0.8" strokeDasharray="3 3">
              <line x1="30" y1="110" x2="890" y2="110" />
              <line x1="30" y1="220" x2="890" y2="220" />
              <line x1="30" y1="330" x2="890" y2="330" />
              <line x1="230" y1="30" x2="230" y2="400" />
              <line x1="470" y1="30" x2="470" y2="400" />
              <line x1="710" y1="30" x2="710" y2="400" />
            </g>

            {/* Continents Vectors (Curated Dark Landmasses) */}
            <g fill="#162032" stroke="#24334d" strokeWidth="1">
              {/* North America */}
              <path d="M120,80 L180,60 L240,65 L290,90 L320,80 L350,110 L330,130 L270,140 L260,170 L280,200 L250,230 L220,200 L180,180 L150,140 L130,110 Z" />
              {/* Greenland */}
              <path d="M340,40 L400,35 L420,65 L370,85 L335,65 Z" />
              {/* South America */}
              <path d="M260,240 L310,240 L360,280 L370,330 L350,390 L320,430 L300,410 L290,340 L270,290 Z" />
              {/* Europe */}
              <path d="M440,90 L480,75 L520,80 L550,105 L540,140 L500,160 L460,150 L435,120 Z" />
              {/* Africa */}
              <path d="M440,170 L510,165 L560,210 L580,260 L560,330 L520,380 L480,360 L450,280 L430,220 Z" />
              {/* Asia */}
              <path d="M540,85 L640,65 L760,75 L840,110 L870,160 L830,210 L780,220 L740,260 L690,270 L650,240 L600,210 L560,170 L550,120 Z" />
              {/* Australia */}
              <path d="M760,340 L830,330 L870,370 L850,420 L780,420 L750,380 Z" />
            </g>

            {/* Hotspots */}
            {mapHotspots.map((node) => {
              const isHovered = hoveredCountry === node.code;
              return (
                <g
                  key={node.code}
                  onMouseEnter={() => setHoveredCountry(node.code)}
                  onMouseLeave={() => setHoveredCountry(null)}
                  className="cursor-pointer transition-all duration-200"
                >
                  {/* Outer circle */}
                  <circle
                    cx={node.cx}
                    cy={node.cy}
                    r={node.r * 1.5}
                    fill="none"
                    stroke={isHovered ? "#38bdf8" : "#0ea5e9"}
                    strokeWidth={isHovered ? "2" : "1.2"}
                    strokeOpacity={isHovered ? "0.8" : "0.35"}
                  />

                  {/* Glowing core */}
                  <circle
                    cx={node.cx}
                    cy={node.cy}
                    r={node.r}
                    fill="url(#threatGlow)"
                    stroke="#38bdf8"
                    strokeWidth={isHovered ? "2" : "1"}
                  />

                  {/* Center dot */}
                  <circle
                    cx={node.cx}
                    cy={node.cy}
                    r={isHovered ? 4.5 : 3}
                    fill={isHovered ? "#ffffff" : "#bae6fd"}
                    stroke="#0284c7"
                    strokeWidth="1.2"
                  />
                </g>
              );
            })}
          </svg>

          {/* Bottom legend inside map */}
          <div className="mt-2 flex items-center justify-between text-[10px] text-zinc-500">
            <span className="flex items-center gap-1.5">
              <span className="inline-block h-2 w-2 rounded-full bg-sky-400" />
              Circle size indicates attack volume
            </span>
            {hoveredCountry && (
              <span className="font-mono text-sky-400">
                Selected: {mapHotspots.find((m) => m.code === hoveredCountry)?.name} (
                {mapHotspots.find((m) => m.code === hoveredCountry)?.attacks} attacks)
              </span>
            )}
          </div>
        </div>

        {/* Right Top 5 Countries List */}
        <div className="md:col-span-5 flex flex-col justify-between h-full pl-0 md:pl-2">
          <div className="flex items-center justify-between pb-2 text-[11px] font-semibold text-zinc-400 border-b border-zinc-800/80">
            <span>Top 5 Countries</span>
            <span>Attacks</span>
          </div>

          <div className="divide-y divide-zinc-800/60 flex-1 flex flex-col justify-around py-1">
            {topCountries.map((item) => {
              const isHovered = hoveredCountry === item.code;
              return (
                <div
                  key={item.code}
                  onMouseEnter={() => setHoveredCountry(item.code)}
                  onMouseLeave={() => setHoveredCountry(null)}
                  className={`flex items-center justify-between py-2 px-2 rounded-lg transition-colors cursor-pointer ${
                    isHovered ? "bg-zinc-800/40" : "hover:bg-zinc-800/20"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex items-center justify-center h-5 w-6 rounded bg-zinc-800 border border-zinc-700/80 text-[10px] font-mono font-bold text-zinc-300">
                      {item.code}
                    </span>
                    <span className="text-xs font-medium text-zinc-200">{item.name}</span>
                  </div>

                  <div className="flex items-center gap-2 text-right">
                    <span className="font-mono text-xs font-semibold text-white">
                      {item.attacks.toLocaleString()}
                    </span>
                    <span className="text-[11px] font-mono text-zinc-400 w-8 text-right">
                      {item.percentage}%
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
