"use client";

import React from "react";
import { Globe } from "lucide-react";
import { useTelemetry } from "@/context/TelemetryContext";

export const AttackSourceByCountry: React.FC = () => {
  const { snapshot, hitCount } = useTelemetry();

  // Country flags & colors mapping
  const countryMeta: Record<string, { flag: string; barColor: string }> = {
    China: { flag: "🇨🇳", barColor: "#ef4444" },
    Russia: { flag: "🇷🇺", barColor: "#f97316" },
    "United States": { flag: "🇺🇸", barColor: "#3b82f6" },
    Germany: { flag: "🇩🇪", barColor: "#eab308" },
    Netherlands: { flag: "🇳🇱", barColor: "#06b6d4" },
    Vietnam: { flag: "🇻🇳", barColor: "#10b981" },
    Brazil: { flag: "🇧🇷", barColor: "#8b5cf6" },
    Iran: { flag: "🇮🇷", barColor: "#ec4899" },
  };

  const countries =
    snapshot?.threatIntel?.topThreatCountries && snapshot.threatIntel.topThreatCountries.length > 0
      ? snapshot.threatIntel.topThreatCountries.slice(0, 5).map((item) => {
          const meta = countryMeta[item.name] || { flag: "🌐", barColor: "#38bdf8" };
          return {
            country: item.name,
            flag: meta.flag,
            percentage: item.percentage,
            attacks: item.attacks,
            barColor: meta.barColor,
          };
        })
      : [
          { country: "China", flag: "🇨🇳", percentage: 0, attacks: 0, barColor: "#ef4444" },
          { country: "Russia", flag: "🇷🇺", percentage: 0, attacks: 0, barColor: "#f97316" },
          { country: "United States", flag: "🇺🇸", percentage: 0, attacks: 0, barColor: "#3b82f6" },
          { country: "Germany", flag: "🇩🇪", percentage: 0, attacks: 0, barColor: "#eab308" },
          { country: "Netherlands", flag: "🇳🇱", percentage: 0, attacks: 0, barColor: "#06b6d4" },
        ];

  return (
    <div className="h-full flex-1 flex flex-col justify-between rounded-xl border border-zinc-700/80 bg-[#0e1320] p-4.5 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-zinc-800/80">
        <div className="flex items-center gap-2">
          <Globe className="h-4 w-4 text-sky-400" />
          <h3 className="text-xs font-semibold text-white tracking-tight">
            Attack Source by Country
          </h3>
        </div>
        {hitCount > 0 && (
          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-sky-500/20 text-sky-300 border border-sky-500/40 animate-pulse">
            {snapshot?.countriesCount || 0} Origins
          </span>
        )}
      </div>

      {/* Rows */}
      <div className="mt-3 space-y-3 flex-1 flex flex-col justify-between">
        {countries.map((item) => (
          <div key={item.country} className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-1.5 font-medium text-zinc-300">
                <span>{item.flag}</span>
                <span className="truncate max-w-[100px]">{item.country}</span>
              </span>

              <div className="flex items-center gap-2 font-mono text-[11px]">
                <span className="text-zinc-400">{item.percentage}%</span>
                <span className="text-white font-semibold">{item.attacks.toLocaleString()}</span>
              </div>
            </div>

            {/* Progress bar */}
            <div className="w-full h-1.5 rounded-full bg-zinc-800/80 overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${item.percentage}%`,
                  backgroundColor: item.barColor,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
