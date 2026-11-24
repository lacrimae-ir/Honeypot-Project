"use client";

import React from "react";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { ThreatIntelKpi } from "../../types/threatIntelligence";
import { useTelemetry } from "@/context/TelemetryContext";

interface ThreatIntelKpisProps {
  metrics: ThreatIntelKpi[];
}

export const ThreatIntelKpis: React.FC<ThreatIntelKpisProps> = ({ metrics }) => {
  const { hitCount } = useTelemetry();

  return (
    <div className="rounded-xl border border-zinc-700/80 bg-[#0e1320] shadow-sm overflow-hidden">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-zinc-700">
        {metrics.map((metric) => {
          const isUp = metric.changeDirection === "up";
          // In cybersecurity, increasing threats (actors, IPs, TTPs) are negative (red/rose)
          const isThreatRising = metric.isNegativeSentiment && isUp;
          const isThreatFalling = !metric.isNegativeSentiment && !isUp;

          const trendColor = isThreatRising
            ? "text-rose-400"
            : isThreatFalling
              ? "text-emerald-400"
              : "text-zinc-400";

          return (
            <div key={metric.id} className="p-5 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-zinc-400">{metric.label}</span>
                {hitCount > 0 && metric.id === "threat_actors" && (
                  <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-mono font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 animate-pulse">
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />+{hitCount} Live
                  </span>
                )}
              </div>

              <div className="mt-3 flex items-baseline gap-2.5">
                <span className="font-mono text-3xl font-bold tracking-tight text-white">
                  {metric.value}
                </span>

                <span
                  className={`inline-flex items-center text-xs font-medium font-mono ${trendColor}`}
                >
                  {isUp ? (
                    <ArrowUpRight className="h-3.5 w-3.5 mr-0.5" />
                  ) : (
                    <ArrowDownRight className="h-3.5 w-3.5 mr-0.5" />
                  )}
                  {metric.changePercent}%
                </span>
              </div>

              <span className="mt-2 text-[11px] text-zinc-500">{metric.comparisonText}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
