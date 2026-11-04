"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { LATEST_THREAT_INTEL_ALERTS } from "../../data/threatIntelData";

export const LatestThreatIntel: React.FC = () => {
  return (
    <div className="h-full flex-1 flex flex-col justify-between rounded-xl border border-zinc-800/80 bg-[#0e1320] p-5 shadow-sm">
      {/* Header */}
      <div className="flex items-start justify-between pb-3">
        <div>
          <h2 className="text-base font-semibold text-white tracking-tight">
            Latest Threat Intelligence
          </h2>
          <p className="mt-0.5 text-xs text-zinc-400">Real-time security advisories & indicators</p>
        </div>
        <a
          href="#all-intel"
          className="group inline-flex items-center gap-1 text-xs font-medium text-sky-400 hover:text-sky-300 transition-colors"
        >
          <span>View all</span>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>

      {/* Alert Feed items */}
      <div className="divide-y divide-zinc-800/70 border-t border-zinc-800/70 flex-1 flex flex-col justify-between">
        {LATEST_THREAT_INTEL_ALERTS.map((alert) => {
          const badgeStyles =
            alert.severity === "HIGH"
              ? "bg-rose-500/10 text-rose-400 border-rose-500/20"
              : alert.severity === "MEDIUM"
                ? "bg-amber-500/10 text-amber-400 border-amber-500/20"
                : "bg-sky-500/10 text-sky-400 border-sky-500/20";

          return (
            <div
              key={alert.id}
              className="py-2.5 transition-colors hover:bg-zinc-800/20 rounded px-1 group"
            >
              <div className="flex items-center gap-2">
                <span
                  className={`inline-flex items-center px-1.5 py-0.2 rounded text-[10px] font-mono font-bold border ${badgeStyles}`}
                >
                  {alert.severity}
                </span>
                <h3 className="text-xs font-semibold text-zinc-200 group-hover:text-white transition-colors truncate">
                  {alert.title}
                </h3>
              </div>
              <p className="mt-1 text-[11px] text-zinc-400 leading-relaxed">{alert.description}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
