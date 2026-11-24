"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { useTelemetry } from "@/context/TelemetryContext";
import { SERVICE_KPIS } from "../../data/serviceOverviewData";

export const ServiceOverviewKpis: React.FC = () => {
  const { hitCount, snapshot } = useTelemetry();

  const totalAttacksCount = hitCount;
  const uniqueIpsCount = snapshot?.uniqueIpsCount || 0;
  const countriesCount = snapshot?.countriesCount || 0;
  const targetedServicesCount = snapshot
    ? Object.values(snapshot.serviceHits).filter((v) => v > 0).length
    : 0;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {SERVICE_KPIS.map((kpi) => {
        let displayVal = "0";
        let isHighlighted = false;

        if (kpi.id === "total_attacks") {
          displayVal = totalAttacksCount.toLocaleString();
          isHighlighted = hitCount > 0;
        } else if (kpi.id === "unique_ips") {
          displayVal = uniqueIpsCount.toLocaleString();
          isHighlighted = hitCount > 0;
        } else if (kpi.id === "countries") {
          displayVal = countriesCount.toLocaleString();
          isHighlighted = countriesCount > 0;
        } else if (kpi.id === "targeted_services") {
          displayVal = targetedServicesCount.toString();
          isHighlighted = targetedServicesCount > 0;
        }

        return (
          <div
            key={kpi.id}
            className={`rounded-xl border bg-[#0e1320] p-4.5 shadow-sm flex flex-col justify-between transition-all duration-300 ${
              isHighlighted
                ? "border-sky-500/80 shadow-[0_0_15px_rgba(56,189,248,0.2)]"
                : "border-zinc-700/80"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-zinc-400 block tracking-wide">
                {kpi.label}
              </span>
              {isHighlighted && (
                <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-sky-500/20 text-sky-300 border border-sky-500/40 animate-pulse">
                  +{hitCount} Live
                </span>
              )}
            </div>

            <div className="mt-2 flex items-baseline gap-2.5">
              <span
                className={`font-mono text-2xl lg:text-3xl font-bold tracking-tight transition-colors duration-300 ${
                  isHighlighted ? "text-sky-300" : "text-white"
                }`}
              >
                {displayVal}
              </span>
              <span
                className={`inline-flex items-center text-xs font-mono font-semibold ${
                  hitCount > 0
                    ? kpi.id === "countries"
                      ? "text-emerald-400"
                      : "text-rose-400"
                    : "text-zinc-500"
                }`}
              >
                <ArrowUpRight className="h-3.5 w-3.5 mr-0.5" />
                {hitCount > 0 ? `${kpi.deltaPercent}%` : "0%"}
              </span>
            </div>

            <span className="mt-1 text-[11px] text-zinc-500 font-mono">
              {hitCount > 0 && kpi.id === "total_attacks"
                ? `+${hitCount} live attacks intercepted this session`
                : hitCount > 0
                  ? kpi.comparisonText
                  : "Awaiting simulator stream"}
            </span>
          </div>
        );
      })}
    </div>
  );
};
