"use client";

import React, { useState } from "react";
import { ArrowUpRight, ShieldAlert } from "lucide-react";
import { useTelemetry } from "@/context/TelemetryContext";
import { ThreatMapCanvas } from "./common/ThreatMapCanvas";

export const GlobalAttackMap: React.FC = () => {
  const { hitCount, snapshot } = useTelemetry();
  const [hoveredContinent, setHoveredContinent] = useState<string | null>(null);

  const continentHits = snapshot?.continentHits || {};

  const rawContinents = [
    { id: "na", name: "North America" },
    { id: "sa", name: "South America" },
    { id: "eu", name: "Europe" },
    { id: "af", name: "Africa" },
    { id: "as", name: "Asia" },
    { id: "oc", name: "Oceania" },
  ];

  const maxContinentCount = Math.max(1, ...rawContinents.map((c) => continentHits[c.id] || 0));

  const continentCards = rawContinents.map((c) => {
    const countNum = continentHits[c.id] || 0;
    const isHighest = countNum > 0 && countNum === maxContinentCount;
    return {
      ...c,
      count: countNum.toLocaleString(),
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

      {/* Dotted World Threat Map (threat.gg style) */}
      <div className="my-2">
        <ThreatMapCanvas snapshot={snapshot} hitCount={hitCount} />
      </div>

      {/* Continental Breakdown Bottom Strip */}
      <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 pt-2 border-t border-zinc-800/80">
        {continentCards.map((continent) => {
          const isSelected = hoveredContinent === continent.id;
          const isHighest = continent.isHighest;

          return (
            <div
              key={continent.id}
              onMouseEnter={() => setHoveredContinent(continent.id)}
              onMouseLeave={() => setHoveredContinent(null)}
              className={`rounded-lg border px-3 py-2 transition-all cursor-pointer ${
                isSelected
                  ? "border-rose-500/50 bg-rose-950/15"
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
          <span className="inline-block h-2 w-2 rounded-full bg-rose-500" />
          Thermal blooms & arcs indicate live attack trajectories
        </span>
        <span className="font-mono">Telemetry Nodes: Global Sensors Active</span>
      </div>
    </div>
  );
};
