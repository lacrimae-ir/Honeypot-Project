"use client";

import React from "react";
import { Globe2 } from "lucide-react";
import { useTelemetry } from "@/context/TelemetryContext";

interface FallbackCountry {
  name: string;
  code: string;
  ips: number;
  percentage: number;
  color: string;
}

const FALLBACK_COUNTRIES: FallbackCountry[] = [
  { name: "China", code: "CN", ips: 24190, percentage: 35.4, color: "#f43f5e" },
  { name: "Russia", code: "RU", ips: 16420, percentage: 24.0, color: "#f97316" },
  { name: "United States", code: "US", ips: 11280, percentage: 16.5, color: "#38bdf8" },
  { name: "Netherlands", code: "NL", ips: 6840, percentage: 10.0, color: "#34d399" },
  { name: "Brazil", code: "BR", ips: 5470, percentage: 8.0, color: "#a78bfa" },
  { name: "Other (137 countries)", code: "OTH", ips: 4221, percentage: 6.1, color: "#64748b" },
];

export const TenantOriginGeoCard: React.FC = () => {
  const { snapshot, lastAttack, hitCount } = useTelemetry();

  const countries = snapshot?.countryStats?.length ? snapshot.countryStats : FALLBACK_COUNTRIES;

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
        <div className="flex items-center gap-2 font-mono text-[10px]">
          {hitCount > 0 && (
            <span className="text-sky-400 bg-sky-500/10 px-1.5 py-0.5 rounded border border-sky-500/20">
              Live GeoIP Feed
            </span>
          )}
          <span className="text-zinc-400">142 Countries</span>
        </div>
      </div>

      {/* Origin List with Dynamic Progress Bars */}
      <div className="my-3 space-y-3">
        {countries.map((country) => {
          const isJustHit =
            lastAttack &&
            (lastAttack.countryCode === country.code ||
              lastAttack.country.toLowerCase() === country.name.toLowerCase());

          return (
            <div
              key={country.name}
              className={`space-y-1 p-1 rounded-lg transition-colors duration-300 ${
                isJustHit ? "bg-zinc-800/60" : ""
              }`}
            >
              <div className="flex items-center justify-between text-xs">
                <span className="text-zinc-200 font-medium flex items-center gap-1.5">
                  {isJustHit && (
                    <span className="h-1.5 w-1.5 rounded-full bg-sky-400 animate-ping" />
                  )}
                  {country.name}
                </span>
                <div className="flex items-center gap-2 font-mono">
                  <span className="text-zinc-400 text-[11px]">
                    {country.ips.toLocaleString()} IPs
                  </span>
                  <span
                    className={`font-semibold w-12 text-right transition-colors ${
                      isJustHit ? "text-sky-300" : "text-white"
                    }`}
                  >
                    {country.percentage}%
                  </span>
                </div>
              </div>

              {/* Progress bar with smooth transition */}
              <div className="h-1.5 w-full rounded-full bg-zinc-800 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500 ease-out"
                  style={{
                    width: `${country.percentage}%`,
                    backgroundColor: country.color,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer Info */}
      <div className="pt-2 border-t border-zinc-800/60 flex items-center justify-between text-[11px] text-zinc-400 font-mono">
        <span>Global Sensor Telemetry</span>
        <span className="text-sky-400">Live GeoIP v2 DB</span>
      </div>
    </div>
  );
};
