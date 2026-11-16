"use client";

import React from "react";
import { Flame } from "lucide-react";

export const GlobalThreatHeatmap: React.FC = () => {
  // Density hotspot clusters with multi-layered glow
  const heatmapClusters = [
    { cx: 210, cy: 75, r: 24, intensity: "high" }, // US East
    { cx: 160, cy: 70, r: 18, intensity: "med" }, // US West
    { cx: 280, cy: 155, r: 16, intensity: "med" }, // Brazil
    { cx: 480, cy: 65, r: 26, intensity: "high" }, // Western Europe
    { cx: 520, cy: 70, r: 20, intensity: "high" }, // Eastern Europe
    { cx: 640, cy: 105, r: 22, intensity: "high" }, // India
    { cx: 720, cy: 85, r: 28, intensity: "peak" }, // East Asia / China
    { cx: 770, cy: 100, r: 16, intensity: "med" }, // SE Asia
    { cx: 780, cy: 165, r: 14, intensity: "low" }, // Australia
    { cx: 490, cy: 125, r: 12, intensity: "low" }, // Africa
  ];

  return (
    <div className="h-full flex-1 flex flex-col justify-between rounded-xl border border-zinc-700/80 bg-[#0e1320] p-4.5 shadow-sm">
      {/* Header */}
      <div className="flex items-center gap-2 pb-3 border-b border-zinc-800/80">
        <Flame className="h-4 w-4 text-rose-400" />
        <h3 className="text-xs font-semibold text-white tracking-tight">Heatmap</h3>
      </div>

      {/* SVG Map Density Visualization */}
      <div className="relative mt-2 flex-1 w-full flex items-center justify-center rounded-lg border border-zinc-800/60 bg-[#0a0e18] p-2 overflow-hidden">
        <svg viewBox="0 0 920 380" className="w-full h-auto max-h-[145px] select-none">
          <defs>
            <radialGradient id="heatPeak" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ef4444" stopOpacity="0.95" />
              <stop offset="35%" stopColor="#f59e0b" stopOpacity="0.75" />
              <stop offset="70%" stopColor="#06b6d4" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="heatHigh" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#f97316" stopOpacity="0.9" />
              <stop offset="40%" stopColor="#eab308" stopOpacity="0.65" />
              <stop offset="75%" stopColor="#06b6d4" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="heatMed" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#eab308" stopOpacity="0.85" />
              <stop offset="50%" stopColor="#06b6d4" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="heatLow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.7" />
              <stop offset="60%" stopColor="#3b82f6" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#1e3a8a" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Continents Outline */}
          <g fill="#141d2e" stroke="#1f2c42" strokeWidth="0.8">
            <path d="M120,60 L240,55 L290,75 L320,65 L350,90 L330,110 L260,140 L280,170 L220,170 L150,110 Z" />
            <path d="M250,195 L340,230 L350,270 L310,340 L260,240 Z" />
            <path d="M430,70 L520,60 L540,115 L460,125 Z" />
            <path d="M430,140 L540,170 L550,220 L500,310 L450,225 Z" />
            <path d="M530,65 L760,55 L840,85 L850,130 L780,180 L670,205 L590,170 L540,100 Z" />
            <path d="M740,265 L840,260 L850,320 L760,330 Z" />
          </g>

          {/* Heatmap Glow Density Nodes */}
          {heatmapClusters.map((cluster, i) => {
            const gradId =
              cluster.intensity === "peak"
                ? "url(#heatPeak)"
                : cluster.intensity === "high"
                  ? "url(#heatHigh)"
                  : cluster.intensity === "med"
                    ? "url(#heatMed)"
                    : "url(#heatLow)";

            return (
              <g key={i}>
                <circle cx={cluster.cx} cy={cluster.cy} r={cluster.r * 2} fill={gradId} />
                <circle cx={cluster.cx} cy={cluster.cy} r={cluster.r} fill={gradId} />
              </g>
            );
          })}
        </svg>
      </div>

      {/* Spectrum Legend Bar */}
      <div className="mt-2.5 flex items-center justify-between gap-2 text-[10px] text-zinc-400 font-mono">
        <span>Low</span>
        <div className="flex-1 h-1.5 rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 via-amber-400 to-rose-500 mx-2 shadow-inner" />
        <span className="text-rose-400">High</span>
      </div>
    </div>
  );
};
