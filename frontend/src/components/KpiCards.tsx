"use client";

import React from "react";
import { ArrowUpRight, TrendingUp } from "lucide-react";
import { KpiMetric } from "../types/honeypot";

interface KpiCardsProps {
  metrics: KpiMetric[];
}

export const KpiCards: React.FC<KpiCardsProps> = ({ metrics }) => {
  return (
    <div className="w-full rounded-xl border border-zinc-800/80 bg-[#0e1320] shadow-sm backdrop-blur-sm overflow-hidden">
      <div className="grid grid-cols-1 divide-y md:grid-cols-3 md:divide-y-0 md:divide-x divide-zinc-800/80">
        {metrics.map((metric) => {
          // Coral/Rose for attack volume spikes, Emerald for country breadth
          const isThreatIncrease = metric.isPositiveBad;

          return (
            <div
              key={metric.id}
              className="group relative p-5 transition-colors hover:bg-zinc-800/20"
            >
              {/* Subtle accent glow line on hover */}
              <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-sky-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-zinc-400 tracking-wide">
                  {metric.label}
                </span>
                <span className="text-zinc-600 group-hover:text-zinc-500 transition-colors">
                  <TrendingUp className="h-4 w-4" />
                </span>
              </div>

              {/* Main Metric Value */}
              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-3xl lg:text-4xl font-bold tracking-tight text-white font-mono">
                  {metric.value}
                </span>
              </div>

              {/* Delta & Baseline */}
              <div className="mt-2.5 flex items-center gap-1.5 text-xs">
                <div
                  className={`inline-flex items-center gap-0.5 font-semibold ${
                    isThreatIncrease ? "text-rose-400" : "text-emerald-400"
                  }`}
                >
                  <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.5]" />
                  <span>{metric.changePercent}%</span>
                </div>
                <span className="text-zinc-500">{metric.comparisonText}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
