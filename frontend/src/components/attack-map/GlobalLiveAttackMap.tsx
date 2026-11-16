"use client";

import React, { useState } from "react";
import { Shield, Plus, Minus, RotateCcw } from "lucide-react";
import { ATTACK_HUBS, ATTACK_TRAJECTORIES } from "../../data/attackMapData";

export const GlobalLiveAttackMap: React.FC = () => {
  const [zoomLevel, setZoomLevel] = useState(1);
  const [activeProtocol, setActiveProtocol] = useState<string | null>(null);
  const [hoveredHub, setHoveredHub] = useState<string | null>(null);

  const protocols = [
    { name: "Web", color: "#f43f5e" },
    { name: "SSH", color: "#f97316" },
    { name: "RDP", color: "#a855f7" },
    { name: "FTP", color: "#38bdf8" },
    { name: "Telnet", color: "#10b981" },
    { name: "Other", color: "#94a3b8" },
  ];

  const handleZoomIn = () => setZoomLevel((prev) => Math.min(prev + 0.2, 1.6));
  const handleZoomOut = () => setZoomLevel((prev) => Math.max(prev - 0.2, 0.8));
  const handleResetZoom = () => setZoomLevel(1);

  const filteredTrajectories = activeProtocol
    ? ATTACK_TRAJECTORIES.filter((t) => t.protocol === activeProtocol)
    : ATTACK_TRAJECTORIES;

  return (
    <div className="h-full flex-1 flex flex-col justify-between rounded-xl border border-zinc-700/80 bg-[#0e1320] p-5 shadow-sm">
      {/* Header */}
      <div className="flex items-start justify-between pb-3">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-sky-500/10 border border-sky-500/20 text-sky-400">
            <Shield className="h-4.5 w-4.5" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-white tracking-tight">Global Attack Map</h2>
            <p className="mt-0.5 text-xs text-zinc-400">
              Live visualization of cyber attacks targeting our honeypot services
            </p>
          </div>
        </div>
      </div>

      {/* SVG Map Container */}
      <div className="relative my-2 w-full flex-1 rounded-lg border border-zinc-800/80 bg-[#0a0e18] p-3 overflow-hidden flex flex-col justify-between min-h-[360px]">
        {/* Subtle grid pattern background */}
        <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:20px_20px] opacity-35 pointer-events-none" />

        <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
          <svg
            viewBox="0 0 960 460"
            className="w-full h-auto max-h-[380px] drop-shadow-md select-none transition-transform duration-300 ease-out"
            style={{ transform: `scale(${zoomLevel})` }}
          >
            <defs>
              <radialGradient id="hotspotRed" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.9" />
                <stop offset="40%" stopColor="#e11d48" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#be123c" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="hotspotOrange" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#f97316" stopOpacity="0.9" />
                <stop offset="40%" stopColor="#ea580c" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#c2410c" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="hotspotBlue" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.85" />
                <stop offset="40%" stopColor="#0284c7" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#0369a1" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="hotspotPurple" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#a855f7" stopOpacity="0.85" />
                <stop offset="40%" stopColor="#9333ea" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#7e22ce" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="hotspotGreen" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.85" />
                <stop offset="40%" stopColor="#059669" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#047857" stopOpacity="0" />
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

            {/* Continents Vectors (Dark landmass silhouettes) */}
            <g fill="#162032" stroke="#24334d" strokeWidth="1">
              {/* North America */}
              <path d="M120,80 L180,60 L240,65 L290,90 L320,80 L350,110 L330,130 L270,140 L260,170 L280,200 L250,230 L220,200 L180,180 L150,140 L130,110 Z" />
              {/* Greenland */}
              <path d="M340,40 L400,35 L420,65 L370,85 L335,65 Z" />
              {/* South America */}
              <path d="M260,240 L310,240 L360,280 L370,330 L350,390 L320,430 L300,410 L290,340 L270,290 Z" />
              {/* Europe */}
              <path d="M440,90 L480,75 L520,80 L550,105 L540,140 L500,160 L460,150 L435,120 Z" />
              {/* UK & Ireland */}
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

            {/* Attack Trajectory Curved Arcs */}
            <g>
              {filteredTrajectories.map((arc) => {
                const isSelected = activeProtocol === arc.protocol;
                return (
                  <g key={arc.id} className="transition-opacity duration-300">
                    {/* Glowing wider shadow arc */}
                    <path
                      d={`M ${arc.x1} ${arc.y1} Q ${arc.cx} ${arc.cy} ${arc.x2} ${arc.y2}`}
                      fill="none"
                      stroke={arc.color}
                      strokeWidth={isSelected ? "3" : "1.8"}
                      strokeOpacity={isSelected ? "0.6" : "0.3"}
                    />
                    {/* Crisp core stroke arc */}
                    <path
                      d={`M ${arc.x1} ${arc.y1} Q ${arc.cx} ${arc.cy} ${arc.x2} ${arc.y2}`}
                      fill="none"
                      stroke={arc.color}
                      strokeWidth="1.2"
                      strokeOpacity={isSelected ? "1" : "0.85"}
                    />
                    {/* Head marker dot */}
                    <circle
                      cx={arc.x2}
                      cy={arc.y2}
                      r="2.5"
                      fill="#ffffff"
                      stroke={arc.color}
                      strokeWidth="1.5"
                    />
                  </g>
                );
              })}
            </g>

            {/* Regional Attack Hubs */}
            {ATTACK_HUBS.map((hub) => {
              const isHovered = hoveredHub === hub.id;
              const isPeak = hub.id === "as";

              const getGradient = (id: string) => {
                switch (id) {
                  case "as":
                  case "na":
                    return "url(#hotspotRed)";
                  case "eu":
                    return "url(#hotspotOrange)";
                  case "sa":
                    return "url(#hotspotBlue)";
                  case "af":
                    return "url(#hotspotGreen)";
                  case "oc":
                    return "url(#hotspotPurple)";
                  default:
                    return "url(#hotspotRed)";
                }
              };

              const glowRadius = isPeak ? 48 : hub.id === "eu" ? 38 : 30;

              return (
                <g
                  key={hub.id}
                  onMouseEnter={() => setHoveredHub(hub.id)}
                  onMouseLeave={() => setHoveredHub(null)}
                  className="cursor-pointer"
                >
                  {/* Concentric Glow Disc */}
                  <circle
                    cx={hub.cx}
                    cy={hub.cy}
                    r={glowRadius}
                    fill={getGradient(hub.id)}
                    className="transition-all duration-300"
                    opacity={isHovered ? 1 : 0.85}
                  />

                  {/* Outer ring */}
                  <circle
                    cx={hub.cx}
                    cy={hub.cy}
                    r={glowRadius * 0.75}
                    fill="none"
                    stroke={hub.color}
                    strokeWidth={isHovered ? "2" : "1.2"}
                    strokeOpacity={isHovered ? "0.9" : "0.5"}
                  />

                  {/* Inner Solid Focal Core */}
                  <circle
                    cx={hub.cx}
                    cy={hub.cy}
                    r={isPeak ? 5 : 4}
                    fill="#ffffff"
                    stroke={hub.color}
                    strokeWidth="2"
                  />

                  {/* Hub Label Badge */}
                  <g
                    transform={`translate(${hub.cx}, ${
                      hub.id === "eu" || hub.id === "na"
                        ? hub.cy - glowRadius - 12
                        : hub.cy + glowRadius + 16
                    })`}
                  >
                    <text
                      x="0"
                      y="-4"
                      textAnchor="middle"
                      fill="#e2e8f0"
                      fontSize="10"
                      fontWeight="600"
                    >
                      {hub.name}
                    </text>
                    <text
                      x="0"
                      y="9"
                      textAnchor="middle"
                      fill={hub.color}
                      fontSize="9.5"
                      fontFamily="monospace"
                      fontWeight="700"
                    >
                      {hub.attacks.toLocaleString()}
                    </text>
                  </g>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Map Bottom Legend & Zoom Controls */}
        <div className="mt-3 pt-3 border-t border-zinc-800/80 flex flex-wrap items-center justify-between gap-3 text-xs z-10">
          {/* Protocol Legend Filter */}
          <div className="flex flex-wrap items-center gap-3">
            {protocols.map((proto) => {
              const isActive = activeProtocol === proto.name;
              return (
                <button
                  key={proto.name}
                  onClick={() => setActiveProtocol(isActive ? null : proto.name)}
                  className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[11px] font-medium transition-all cursor-pointer ${
                    isActive
                      ? "bg-zinc-800 text-white ring-1 ring-zinc-600"
                      : "text-zinc-400 hover:text-zinc-200"
                  }`}
                  title={`Filter ${proto.name} protocol`}
                >
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: proto.color }} />
                  <span>{proto.name}</span>
                </button>
              );
            })}
            {activeProtocol && (
              <button
                onClick={() => setActiveProtocol(null)}
                className="text-[10px] text-zinc-500 hover:text-sky-400 font-mono transition-colors"
              >
                Reset filter
              </button>
            )}
          </div>

          {/* Zoom Buttons */}
          <div className="flex items-center gap-1 rounded-lg border border-zinc-800 bg-[#0e1320] p-1 shadow-sm">
            <button
              onClick={handleZoomIn}
              className="p-1 rounded text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer"
              title="Zoom In"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
            <button
              onClick={handleZoomOut}
              className="p-1 rounded text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer"
              title="Zoom Out"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <button
              onClick={handleResetZoom}
              className="p-1 rounded text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer"
              title="Reset View"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
