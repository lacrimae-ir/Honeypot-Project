"use client";

import React from "react";
import { Users, Calendar, ChevronDown, CheckCircle2 } from "lucide-react";

interface TenantHeaderProps {
  timeRange: string;
  onTimeRangeChange: (range: string) => void;
}

export const TenantHeader: React.FC<TenantHeaderProps> = ({ timeRange, onTimeRangeChange }) => {
  return (
    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-1">
      {/* Title & Description */}
      <div className="flex items-start gap-3.5">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sky-500/30 bg-sky-950/40 shadow-inner mt-0.5">
          <Users className="h-5 w-5 text-sky-400" />
        </div>
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
            Honeypot Data Contributor
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-zinc-400">
            Manage your contributed honeypot data, view statistics, and handle data download
            requests.
          </p>
        </div>
      </div>

      {/* Right Controls: Tenant Info Card & Date Range */}
      <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
        {/* Tenant Identity Pill */}
        <div className="flex items-center gap-2 rounded-xl border border-zinc-700/80 bg-[#0e1320] px-3.5 py-2 shadow-sm">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/10 text-sky-400 border border-sky-500/20">
            <span className="text-[11px] font-bold font-mono">CR</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] text-zinc-400 uppercase font-mono tracking-wider">
              Tenant
            </span>
            <span className="text-xs font-semibold text-white truncate max-w-[170px]">
              CyberShield Research Lab
            </span>
          </div>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 ml-1">
            <CheckCircle2 className="h-2.5 w-2.5 text-emerald-400" />
            Active
          </span>
        </div>

        {/* Date Range Selector */}
        <div
          onClick={() => {
            if (onTimeRangeChange) {
              onTimeRangeChange(timeRange === "30d" ? "7d" : timeRange === "7d" ? "24h" : "30d");
            }
          }}
          className="flex items-center gap-2 rounded-xl border border-zinc-700/80 bg-[#0e1320] px-3.5 py-2 shadow-sm text-xs font-medium text-white hover:border-zinc-600 transition-colors cursor-pointer select-none"
        >
          <Calendar className="h-3.5 w-3.5 text-sky-400 shrink-0" />
          <div className="flex flex-col text-left">
            <span className="text-[10px] text-zinc-400 font-mono">Date Range</span>
            <span className="font-semibold text-white">
              {timeRange === "24h"
                ? "Last 24 Hours"
                : timeRange === "7d"
                  ? "Last 7 Days"
                  : "Last 30 Days"}
            </span>
          </div>
          <ChevronDown className="h-3.5 w-3.5 text-zinc-400 ml-1" />
        </div>
      </div>
    </div>
  );
};
