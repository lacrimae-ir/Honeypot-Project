"use client";

import React from "react";
import { ArrowUpRight, TrendingUp } from "lucide-react";
import { useTelemetry } from "@/context/TelemetryContext";
import { KpiMetric } from "../types/honeypot";

interface KpiCardsProps {
  metrics: KpiMetric[];
}

export const KpiCards: React.FC<KpiCardsProps> = ({ metrics }) => {
  const { hitCount, snapshot } = useTelemetry();

  return (
    <div className="w-full rounded-xl border border-zinc-700/80 bg-[#0e1320] shadow-sm backdrop-blur-sm overflow-hidden">
      <div className="grid grid-cols-1 divide-y md:grid-cols-3 md:divide-y-0 md:divide-x divide-zinc-700">
        {metrics.map((metric) => {
          const isThreatIncrease = metric.isPositiveBad;
          const isTotalAttacks = metric.id === "total_attacks";
          const isUniqueIps = metric.id === "unique_ips";
          const isCountries = metric.id === "countries";

          let displayVal = "0";
          if (isTotalAttacks) {
            displayVal = hitCount.toLocaleString();
          } else if (isUniqueIps) {
            displayVal = (snapshot?.uniqueIpsCount || 0).toLocaleString();
          } else if (isCountries) {
            displayVal = (snapshot?.countriesCount || 0).toLocaleString();
          }

          const isHighlighted = isTotalAttacks && hitCount > 0;

          return (
            <div
              key={metric.id}
              className={`group relative p-5 transition-colors duration-300 ${
                isHighlighted ? "bg-sky-950/20" : "hover:bg-zinc-800/20"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-zinc-400 tracking-wide">
                  {metric.label}
                </span>
                <div className="flex items-center gap-1.5">
                  {isHighlighted && (
                    <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-sky-500/20 text-sky-300 border border-sky-500/40 animate-pulse">
                      +{hitCount} Live
                    </span>
                  )}
                  <span className="text-zinc-600 group-hover:text-zinc-500 transition-colors">
                    <TrendingUp className="h-4 w-4" />
                  </span>
                </div>
              </div>

              {/* Main Metric Value */}
              <div className="mt-3 flex items-baseline gap-2">
                <span
                  className={`text-3xl lg:text-4xl font-bold tracking-tight font-mono transition-colors duration-300 ${
                    isHighlighted ? "text-sky-300" : "text-white"
                  }`}
                >
                  {displayVal}
                </span>
              </div>

              {/* Delta & Baseline */}
              <div className="mt-2.5 flex items-center gap-1.5 text-xs">
                <div
                  className={`inline-flex items-center gap-0.5 font-semibold ${
                    hitCount > 0
                      ? isThreatIncrease
                        ? "text-rose-400"
                        : "text-emerald-400"
                      : "text-zinc-500"
                  }`}
                >
                  <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.5]" />
                  <span>
                    {hitCount > 0 ? (isTotalAttacks ? "100%" : `${metric.changePercent}%`) : "0%"}
                  </span>
                </div>
                <span className="text-zinc-500 font-mono text-[11px]">
                  {hitCount > 0
                    ? `+${hitCount} live attacks intercepted this session`
                    : "Awaiting simulator stream"}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
