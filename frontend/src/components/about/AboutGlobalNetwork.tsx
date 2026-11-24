"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { useTelemetry } from "@/context/TelemetryContext";

export const AboutGlobalNetwork: React.FC = () => {
  const { snapshot, hitCount } = useTelemetry();

  const activeContinents = snapshot
    ? Object.values(snapshot.continentHits).filter((c) => c > 0).length
    : 0;
  const activeCountries = snapshot?.countriesCount ?? 0;
  const activeServices = snapshot
    ? Object.values(snapshot.serviceHits).filter((c) => c > 0).length
    : 0;

  const stats = [
    { value: String(activeContinents), label: "Continents" },
    { value: String(activeCountries), label: "Countries" },
    { value: String(activeServices), label: "Services" },
    { value: hitCount > 0 ? `${hitCount}` : "0", label: "Live Hits" },
  ];

  // Honeypot node coordinates on schematic map
  const honeypotNodes = [
    { cx: 160, cy: 90, r: 4, region: "na" }, // NA West
    { cx: 205, cy: 110, r: 4, region: "na" }, // NA East
    { cx: 290, cy: 200, r: 4, region: "sa" }, // SA South
    { cx: 480, cy: 80, r: 4, region: "eu" }, // Europe
    { cx: 505, cy: 105, r: 4, region: "eu" }, // Europe Central
    { cx: 495, cy: 170, r: 4, region: "af" }, // Africa West
    { cx: 660, cy: 115, r: 4, region: "as" }, // Asia Central
    { cx: 720, cy: 135, r: 4, region: "as" }, // Asia East
    { cx: 780, cy: 165, r: 4, region: "as" }, // SE Asia
    { cx: 820, cy: 220, r: 4, region: "oc" }, // Australia
  ];

  return (
    <div className="rounded-xl border border-zinc-700/80 bg-[#0e1320] p-6 sm:p-8 shadow-sm">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Column: Heading, Subtext, 4 Numbers, Link */}
        <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
              A global network. A shared defense.
            </h2>
            <p className="mt-2 text-sm text-zinc-400 leading-relaxed max-w-lg">
              Our distributed infrastructure spans multiple continents and regions, emulating
              vulnerable services to attract and monitor malicious activity.
            </p>
          </div>

          {/* 4 Numbers Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="font-mono text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  {s.value}
                </div>
                <div className="mt-1 text-xs text-zinc-400">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Action Link */}
          <div className="pt-2">
            <a
              href="#sensor-network"
              className="group inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400 hover:text-sky-300 transition-colors"
            >
              <span>Explore the sensor network</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>

        {/* Right Column: Schematic Map Graphic */}
        <div className="lg:col-span-6 flex flex-col justify-between rounded-lg border border-zinc-800/60 bg-[#0a0e18] p-4">
          <svg viewBox="0 0 920 300" className="w-full h-auto max-h-[220px] select-none">
            <defs>
              <radialGradient id="sensorGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.9" />
                <stop offset="60%" stopColor="#0284c7" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#0369a1" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Stylized Continents Outlines (Schematic Projection) */}
            <g fill="#162032" stroke="#24334d" strokeWidth="1.2">
              {/* North America */}
              <path d="M100,70 Q150,40 210,50 T280,70 Q290,110 240,130 T170,140 Q130,120 100,70 Z" />
              {/* Greenland */}
              <path d="M260,30 Q290,20 320,35 T300,60 Q270,55 260,30 Z" />
              {/* South America */}
              <path d="M210,145 Q260,150 290,190 T260,260 Q220,240 210,180 Z" />
              {/* Europe */}
              <path d="M430,70 Q490,55 540,65 T530,120 Q480,120 430,70 Z" />
              {/* Africa */}
              <path d="M440,125 Q510,120 540,160 T510,230 Q460,200 440,125 Z" />
              {/* Asia & Eurasia */}
              <path d="M535,65 Q660,40 780,60 T830,120 Q780,170 690,160 T550,110 Z" />
              {/* Southeast Asia Islands */}
              <path d="M720,180 Q760,180 770,210 T720,220 Z" />
              {/* Australia */}
              <path d="M760,210 Q830,200 850,235 T800,270 Q760,250 760,210 Z" />
            </g>

            {/* Honeypot Location Nodes */}
            {honeypotNodes.map((node, i) => {
              const hasHits = (snapshot?.continentHits[node.region] ?? 0) > 0;
              return (
                <g key={i}>
                  {/* Glow ring */}
                  <circle
                    cx={node.cx}
                    cy={node.cy}
                    r={hasHits ? 13 : 8}
                    fill="url(#sensorGlow)"
                    opacity={hasHits ? 0.85 : 0.15}
                  />
                  {/* Outer ring */}
                  <circle
                    cx={node.cx}
                    cy={node.cy}
                    r={hasHits ? 6.5 : 4.5}
                    fill="none"
                    stroke={hasHits ? "#38bdf8" : "#334155"}
                    strokeWidth="1.2"
                    strokeOpacity={hasHits ? 0.8 : 0.3}
                  />
                  {/* Solid core dot */}
                  <circle
                    cx={node.cx}
                    cy={node.cy}
                    r={hasHits ? 2.8 : 2}
                    fill={hasHits ? "#ffffff" : "#64748b"}
                    stroke="#0284c7"
                    strokeWidth="1"
                  />
                </g>
              );
            })}
          </svg>

          {/* Map Footer Legend */}
          <div className="mt-2 pt-2 border-t border-zinc-800/80 flex items-center justify-between text-[11px] text-zinc-500">
            <span className="flex items-center gap-1.5 text-zinc-400">
              <span className="inline-block h-2 w-2 rounded-full bg-sky-400" />
              Honeypot locations
            </span>
            <span className="font-mono text-zinc-500">Schematic view</span>
          </div>
        </div>
      </div>
    </div>
  );
};
