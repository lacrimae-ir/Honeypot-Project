"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { ABOUT_KPIS } from "../../data/aboutData";

export const AboutKpiStats: React.FC = () => {
  return (
    <div className="rounded-xl border border-zinc-700/80 bg-[#0e1320] shadow-sm overflow-hidden">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-zinc-700">
        {ABOUT_KPIS.map((kpi) => {
          // Attacks, IPs, and Targeted Services spikes in threat context are rose-400; country breadth is emerald-400
          const trendColor = kpi.isThreatSpike ? "text-rose-400" : "text-emerald-400";

          return (
            <div key={kpi.id} className="p-5 flex flex-col justify-between">
              <span className="text-xs font-medium text-zinc-400">{kpi.label}</span>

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
