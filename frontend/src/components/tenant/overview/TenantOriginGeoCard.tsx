"use client";

import React from "react";
import { Globe2 } from "lucide-react";

interface CountryOrigin {
  name: string;
  ips: string;
  percentage: number;
  color: string;
}

const TOP_COUNTRIES: CountryOrigin[] = [
  { name: "China", ips: "24,190", percentage: 35.4, color: "#f43f5e" },
  { name: "Russia", ips: "16,420", percentage: 24.0, color: "#f97316" },
  { name: "United States", ips: "11,280", percentage: 16.5, color: "#38bdf8" },
  { name: "Netherlands", ips: "6,840", percentage: 10.0, color: "#34d399" },
  { name: "Brazil", ips: "5,470", percentage: 8.0, color: "#a78bfa" },
  { name: "Other (137 countries)", ips: "4,221", percentage: 6.1, color: "#64748b" },
];

export const TenantOriginGeoCard: React.FC = () => {
  return (
    <div className="rounded-xl border border-zinc-800/80 bg-[#0e1320] p-5 shadow-sm flex flex-col justify-between h-full">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-zinc-800/60">
        <div className="flex items-center gap-2">
          <Globe2 className="h-4 w-4 text-sky-400" />
          <h3 className="text-sm font-semibold text-white tracking-tight">
            Top Attacker Origins (Geographic)
          </h3>
        </div>
        <span className="text-[10px] font-mono text-zinc-400">142 Countries</span>
      </div>

      {/* Origin List with Progress Bars */}
      <div className="my-3 space-y-3">
        {TOP_COUNTRIES.map((country) => (
          <div key={country.name} className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <span className="text-zinc-200 font-medium">{country.name}</span>
              <div className="flex items-center gap-2 font-mono">
                <span className="text-zinc-400 text-[11px]">{country.ips} IPs</span>
                <span className="text-white font-semibold w-12 text-right">
                  {country.percentage}%
                </span>
              </div>
            </div>

            {/* Progress bar */}
            <div className="h-1.5 w-full rounded-full bg-zinc-800 overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${country.percentage}%`,
                  backgroundColor: country.color,
                }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Footer Info */}
      <div className="pt-2 border-t border-zinc-800/60 flex items-center justify-between text-[11px] text-zinc-400 font-mono">
        <span>Global Sensor Telemetry</span>
        <span className="text-sky-400">Live GeoIP v2 DB</span>
      </div>
    </div>
  );
};
