"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { useTelemetry } from "@/context/TelemetryContext";

export const AboutKpiStats: React.FC = () => {
  const { snapshot, hitCount } = useTelemetry();

  const totalAttacks = snapshot?.hitCount ?? 0;
  const uniqueIps = snapshot?.uniqueIpsCount ?? 0;
  const countries = snapshot?.countriesCount ?? 0;
  const activeServices = snapshot
    ? Object.values(snapshot.serviceHits).filter((count) => count > 0).length
    : 0;

  const dynamicKpis = [
    {
      id: "total_attacks",
      label: "Total Attacks (24h)",
      value: totalAttacks.toLocaleString(),
      deltaPercent: hitCount > 0 ? 37 : 0,
      comparisonText: hitCount > 0 ? `+${hitCount} live attacks` : "vs. previous 24h",
      isThreatSpike: true,
    },
    {
      id: "unique_ips",
      label: "Unique IPs",
      value: uniqueIps.toLocaleString(),
      deltaPercent: hitCount > 0 ? 29 : 0,
      comparisonText: hitCount > 0 ? `+${uniqueIps} unique attackers` : "vs. previous 24h",
      isThreatSpike: true,
    },
    {
      id: "countries",
      label: "Countries",
      value: countries.toLocaleString(),
      deltaPercent: hitCount > 0 ? 18 : 0,
      comparisonText: hitCount > 0 ? `+${countries} origins observed` : "vs. previous 24h",
      isThreatSpike: false,
    },
    {
      id: "targeted_services",
      label: "Targeted Services",
      value: String(activeServices),
      deltaPercent: hitCount > 0 ? 37 : 0,
      comparisonText: hitCount > 0 ? `+${activeServices} ports under probe` : "vs. previous 24h",
      isThreatSpike: true,
    },
  ];

  return (
    <div className="rounded-xl border border-zinc-700/80 bg-[#0e1320] shadow-sm overflow-hidden">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-zinc-700">
        {dynamicKpis.map((kpi) => {
          const trendColor = kpi.isThreatSpike ? "text-rose-400" : "text-emerald-400";

          return (
            <div key={kpi.id} className="p-5 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-zinc-400">{kpi.label}</span>
                {hitCount > 0 && kpi.id === "total_attacks" && (
                  <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-mono font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 animate-pulse">
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />+{hitCount} Live
                  </span>
                )}
              </div>

              <div className="mt-3 flex items-baseline gap-2.5">
                <span className="font-mono text-3xl font-bold tracking-tight text-white">
                  {kpi.value}
                </span>

                <span
                  className={`inline-flex items-center text-xs font-medium font-mono ${trendColor}`}
                >
                  <ArrowUpRight className="h-3.5 w-3.5 mr-0.5" />
                  {kpi.deltaPercent}%
                </span>
              </div>

              <span className="mt-2 text-[11px] text-zinc-500">{kpi.comparisonText}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
