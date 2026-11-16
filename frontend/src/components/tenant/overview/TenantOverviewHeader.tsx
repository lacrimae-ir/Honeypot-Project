"use client";

import React, { useState } from "react";
import { Calendar, Download, CheckCircle2, Check } from "lucide-react";

interface TenantOverviewHeaderProps {
  timeRange: string;
  onTimeRangeChange: (range: string) => void;
}

export const TenantOverviewHeader: React.FC<TenantOverviewHeaderProps> = ({
  timeRange,
  onTimeRangeChange,
}) => {
  const [exported, setExported] = useState(false);

  const handleExport = () => {
    setExported(true);
    setTimeout(() => setExported(false), 2000);
  };

  return (
    <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4 pb-1">
      {/* Title & Description */}
      <div className="min-w-0 flex-1">
        <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">Tenant Overview</h1>
        <p className="mt-1 text-xs sm:text-sm text-zinc-400">
          Executive summary of honeypot telemetry, threat exposure, network node health, and data
          consumption.
        </p>
      </div>

      {/* Right Controls: Single-Row Metadata Pill, Time Range & Export */}
      <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 shrink-0">
        {/* Single-Row Metadata Pill */}
        <div className="hidden lg:flex items-center gap-4 rounded-xl border border-zinc-700/80 bg-[#0e1320] px-4 py-2 text-xs shadow-sm">
          {/* Tenant Identity */}
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-sky-500/10 text-sky-400 border border-sky-500/20">
              <span className="text-[10px] font-bold font-mono">CR</span>
            </div>
            <div className="flex flex-col text-left">
              <span className="text-[9px] text-zinc-500 uppercase font-mono tracking-wider leading-none">
                Tenant
              </span>
              <span className="text-xs font-semibold text-white whitespace-nowrap mt-0.5">
                CyberShield Research Lab
              </span>
            </div>
          </div>

          <div className="h-4 w-[1px] bg-zinc-800" />

          {/* Fleet Status */}
          <div className="flex flex-col text-left">
            <span className="text-[9px] text-zinc-500 uppercase font-mono tracking-wider leading-none">
              Fleet Status
            </span>
            <span className="text-xs font-semibold text-zinc-200 mt-0.5 font-mono">
              12 / 12 Online
            </span>
          </div>

          <div className="h-4 w-[1px] bg-zinc-800" />

          {/* Status */}
          <div className="flex items-center gap-1.5">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <CheckCircle2 className="h-2.5 w-2.5 text-emerald-400" />
              Active
            </span>
          </div>
        </div>

        {/* Date Range Picker */}
        <button
          type="button"
          onClick={() =>
            onTimeRangeChange(timeRange === "30d" ? "7d" : timeRange === "7d" ? "24h" : "30d")
          }
          className="flex items-center gap-2 rounded-xl border border-zinc-700/80 bg-[#0e1320] px-3.5 py-2 text-xs font-medium text-white hover:border-zinc-600 transition-colors cursor-pointer select-none"
        >
          <Calendar className="h-3.5 w-3.5 text-sky-400 shrink-0" />
          <div className="flex flex-col text-left">
            <span className="text-[9px] text-zinc-500 font-mono leading-none">Date Range</span>
            <span className="font-semibold text-white mt-0.5">
              {timeRange === "24h"
                ? "Last 24 Hours"
                : timeRange === "7d"
                  ? "Last 7 Days"
                  : "Last 30 Days"}
            </span>
          </div>
        </button>

        {/* Export Overview Button */}
        <button
          type="button"
          onClick={handleExport}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium bg-sky-500 hover:bg-sky-400 text-zinc-950 font-semibold shadow-sm transition-all cursor-pointer"
        >
          {exported ? (
            <>
              <Check className="h-3.5 w-3.5 text-zinc-950" />
              <span>Exported</span>
            </>
          ) : (
            <>
              <Download className="h-3.5 w-3.5 text-zinc-950" />
              <span>Export Summary</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
