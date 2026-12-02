"use client";

import React, { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { useTelemetry } from "@/context/TelemetryContext";
import { ThreatMapCanvas } from "../common/ThreatMapCanvas";

export const ThreatActorLandscape: React.FC = () => {
  const [hoveredCountry, setHoveredCountry] = useState<string | null>(null);
  const { snapshot, hitCount } = useTelemetry();

  const topCountries = snapshot?.threatIntel?.topThreatCountries || [
    { code: "US", name: "United States", attacks: 0, percentage: 0 },
    { code: "CN", name: "China", attacks: 0, percentage: 0 },
    { code: "DE", name: "Germany", attacks: 0, percentage: 0 },
    { code: "IN", name: "India", attacks: 0, percentage: 0 },
    { code: "RU", name: "Russia", attacks: 0, percentage: 0 },
  ];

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
          href="#attack-map"
          className="group inline-flex items-center gap-1 text-xs font-medium text-sky-400 hover:text-sky-300 transition-colors"
        >
          <span>Explore map</span>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>

      {/* Main Grid: Left Animated Dotted Threat Map + Right Top 5 Countries */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 my-2 flex-1 items-center">
        {/* Left Animated Map Container (matching Overview & Attack Map) */}
        <div className="md:col-span-7">
          <ThreatMapCanvas
            snapshot={snapshot}
            hitCount={hitCount}
            compact
            containerHeightClass="min-h-[290px] sm:min-h-[320px]"
          />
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
