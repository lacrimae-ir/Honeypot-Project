"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { useTelemetry } from "@/context/TelemetryContext";

export const TenantKpis: React.FC = () => {
  const { snapshot, hitCount } = useTelemetry();

  const totalData = snapshot && snapshot.totalDataGb > 0 ? `${snapshot.totalDataGb} GB` : "0 MB";

  const activeNodesCount = snapshot
    ? Object.values(snapshot.nodeStats).filter((n) => n.eventsCount > 0).length
    : 0;

  const totalEvents = snapshot ? snapshot.totalEvents : 0;
  const uniqueIps = snapshot ? snapshot.uniqueIpsCount : 0;

  const dynamicKpis = [
    {
      id: "data_contributed",
      label: "Total Data Contributed",
      value: totalData,
      deltaPercent: hitCount > 0 ? 24 : 0,
      comparisonText: hitCount > 0 ? `+${totalData} live ingress` : "vs. previous 30 days",
    },
    {
      id: "active_honeypots",
      label: "Active Honeypots",
      value: String(activeNodesCount),
      deltaPercent: hitCount > 0 ? 8 : 0,
      comparisonText:
        hitCount > 0 ? `${activeNodesCount} / 6 probed nodes` : "vs. previous 30 days (+0)",
    },
    {
      id: "total_events",
      label: "Total Events",
      value: totalEvents.toLocaleString(),
      deltaPercent: hitCount > 0 ? 36 : 0,
      comparisonText: hitCount > 0 ? `+${hitCount} live attacks` : "vs. previous 30 days",
    },
    {
      id: "unique_ips",
      label: "Unique IPs Captured",
      value: uniqueIps.toLocaleString(),
      deltaPercent: hitCount > 0 ? 28 : 0,
      comparisonText: hitCount > 0 ? `+${uniqueIps} unique attackers` : "vs. previous 30 days",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {dynamicKpis.map((kpi) => (
        <div
          key={kpi.id}
          className="rounded-xl border border-zinc-700/80 bg-[#0e1320] p-4.5 shadow-sm flex flex-col justify-between"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-zinc-400 block tracking-wide">
              {kpi.label}
            </span>
            {hitCount > 0 && kpi.id === "total_events" && (
              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-mono font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 animate-pulse">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />+{hitCount} Live
              </span>
            )}
          </div>

          <div className="mt-2 flex items-baseline gap-2.5">
            <span className="font-mono text-2xl lg:text-3xl font-bold tracking-tight text-white">
              {kpi.value}
            </span>
            <span className="inline-flex items-center text-xs font-mono font-semibold text-emerald-400">
              <ArrowUpRight className="h-3.5 w-3.5 mr-0.5" />
              {kpi.deltaPercent}%
            </span>
          </div>

          <span className="mt-1 text-[11px] text-zinc-500 font-mono">{kpi.comparisonText}</span>
        </div>
      ))}
    </div>
  );
};
