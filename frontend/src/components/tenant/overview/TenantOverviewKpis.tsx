"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { useTelemetry } from "@/context/TelemetryContext";

export const TenantOverviewKpis: React.FC = () => {
  const { snapshot, hitCount } = useTelemetry();

  const totalEventsStr = snapshot
    ? snapshot.totalEvents >= 1_000_000
      ? `${(snapshot.totalEvents / 1_000_000).toFixed(4)}M`
      : snapshot.totalEvents.toLocaleString()
    : "4.8129M";

  const uniqueIpsStr = snapshot ? snapshot.uniqueIpsCount.toLocaleString() : "68,421";

  const quotaUsedGb = snapshot ? 2.4 + hitCount * 0.002 : 2.4;
  const quotaPercent = Math.min(100, Math.round((quotaUsedGb / 10) * 100));

  const kpisData = [
    {
      id: "fleet_health",
      label: "Fleet Health & Uptime",
      value: "100%",
      subtext: "12 / 12 nodes online · 18ms avg latency",
      badge: "Operational",
      badgeType: "positive" as const,
      highlight: false,
    },
    {
      id: "total_events",
      label: "Total Threat Events",
      value: totalEventsStr,
      subtext:
        hitCount > 0
          ? `+${hitCount} live attacks intercepted this session`
          : "Peak rate: 182 req/sec on Oct 24",
      badge: hitCount > 0 ? `+${hitCount} Live` : "+36%",
      badgeType: "positive" as const,
      highlight: hitCount > 0,
    },
    {
      id: "unique_ips",
      label: "Unique Attacker IPs",
      value: uniqueIpsStr,
      subtext: "Originating across 142 distinct countries",
      badge: "+28%",
      badgeType: "positive" as const,
      highlight: false,
    },
    {
      id: "storage_quota",
      label: "Storage Quota Used",
      value: `${quotaUsedGb.toFixed(2)} GB`,
      subtext: `${quotaPercent}% of 10 GB quota · ${(10 - quotaUsedGb).toFixed(2)} GB left`,
      badge: `${quotaPercent}% Used`,
      badgeType: "info" as const,
      highlight: false,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {kpisData.map((kpi) => (
        <div
          key={kpi.id}
          className={`rounded-xl border bg-[#0e1320] p-4.5 shadow-sm flex flex-col justify-between transition-all duration-300 ${
            kpi.highlight ? "border-sky-500/70 shadow-lg shadow-sky-950/40" : "border-zinc-700/80"
          }`}
        >
          <span className="text-xs font-medium text-zinc-400 block tracking-wide font-mono uppercase text-[11px]">
            {kpi.label}
          </span>

          <div className="mt-2 flex items-baseline gap-2.5">
            <span
              className={`font-mono text-2xl lg:text-3xl font-bold tracking-tight transition-colors duration-300 ${
                kpi.highlight ? "text-sky-300" : "text-white"
              }`}
            >
              {kpi.value}
            </span>
            {kpi.badgeType === "positive" ? (
              <span className="inline-flex items-center text-xs font-mono font-semibold text-emerald-400">
                <ArrowUpRight className="h-3.5 w-3.5 mr-0.5" />
                {kpi.badge}
              </span>
            ) : (
              <span className="inline-flex items-center text-[10px] font-mono px-2 py-0.5 rounded bg-sky-500/10 text-sky-400 border border-sky-500/20">
                {kpi.badge}
              </span>
            )}
          </div>

          <span className="mt-1.5 text-[11px] text-zinc-500 font-mono">{kpi.subtext}</span>
        </div>
      ))}
    </div>
  );
};
