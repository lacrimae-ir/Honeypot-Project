"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";

interface OverviewKpiItem {
  id: string;
  label: string;
  value: string;
  subtext: string;
  badge: string;
  badgeType: "positive" | "neutral" | "info";
}

const KPIS_DATA: OverviewKpiItem[] = [
  {
    id: "fleet_health",
    label: "Fleet Health & Uptime",
    value: "100%",
    subtext: "12 / 12 nodes online · 18ms avg latency",
    badge: "Operational",
    badgeType: "positive",
  },
  {
    id: "total_events",
    label: "Total Threat Events",
    value: "4.81M",
    subtext: "Peak rate: 182 req/sec on Oct 24",
    badge: "+36%",
    badgeType: "positive",
  },
  {
    id: "unique_ips",
    label: "Unique Attacker IPs",
    value: "68,421",
    subtext: "Originating across 142 distinct countries",
    badge: "+28%",
    badgeType: "positive",
  },
  {
    id: "storage_quota",
    label: "Storage Quota Used",
    value: "2.4 GB",
    subtext: "24% of 10 GB quota · 7.6 GB remaining",
    badge: "24% Used",
    badgeType: "info",
  },
];

export const TenantOverviewKpis: React.FC = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {KPIS_DATA.map((kpi) => (
        <div
          key={kpi.id}
          className="rounded-xl border border-zinc-700/80 bg-[#0e1320] p-4.5 shadow-sm flex flex-col justify-between"
        >
          <span className="text-xs font-medium text-zinc-400 block tracking-wide font-mono uppercase text-[11px]">
            {kpi.label}
          </span>

          <div className="mt-2 flex items-baseline gap-2.5">
            <span className="font-mono text-2xl lg:text-3xl font-bold tracking-tight text-white">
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
