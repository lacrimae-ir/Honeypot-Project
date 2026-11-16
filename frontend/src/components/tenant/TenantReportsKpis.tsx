"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { TENANT_REPORTS_KPIS } from "../../data/tenantReportsData";

export const TenantReportsKpis: React.FC = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
      {/* Card 1: Total Reports */}
      <div className="flex flex-col justify-between rounded-xl border border-zinc-700/80 bg-[#0e1320] p-5 shadow-sm hover:border-zinc-600 transition-colors">
        <div>
          <span className="text-xs text-zinc-400 font-medium block tracking-wide">
            {TENANT_REPORTS_KPIS[0].label}
          </span>
          <div className="flex items-baseline gap-2.5 mt-2">
            <span className="text-2xl lg:text-3xl font-bold font-mono tracking-tight text-white">
              {TENANT_REPORTS_KPIS[0].value}
            </span>
            <span className="inline-flex items-center text-xs font-mono font-semibold text-emerald-400">
              <ArrowUpRight className="h-3.5 w-3.5 mr-0.5" />
              {TENANT_REPORTS_KPIS[0].deltaPercent}%
            </span>
          </div>
        </div>
        <p className="mt-2.5 text-[11px] text-zinc-500 font-mono">
          {TENANT_REPORTS_KPIS[0].comparisonText}
        </p>
      </div>

      {/* Card 2: Latest Report */}
      <div className="flex flex-col justify-between rounded-xl border border-zinc-700/80 bg-[#0e1320] p-5 shadow-sm hover:border-zinc-600 transition-colors">
        <div>
          <span className="text-xs text-zinc-400 font-medium block tracking-wide">
            {TENANT_REPORTS_KPIS[1].label}
          </span>
          <div className="mt-2 font-mono text-sm sm:text-base font-semibold text-white tracking-tight">
            {TENANT_REPORTS_KPIS[1].value}
          </div>
          <div className="flex items-center gap-1 text-xs text-sky-400 hover:text-sky-300 font-medium mt-1 truncate cursor-pointer transition-colors">
            <span className="truncate">{TENANT_REPORTS_KPIS[1].subtitle}</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
          </div>
        </div>
        <p className="mt-2.5 text-[11px] text-zinc-500 font-mono">
          Automated Q3 Intelligence Pipeline
        </p>
      </div>

      {/* Card 3: Downloads Requested */}
      <div className="flex flex-col justify-between rounded-xl border border-zinc-700/80 bg-[#0e1320] p-5 shadow-sm hover:border-zinc-600 transition-colors">
        <div>
          <span className="text-xs text-zinc-400 font-medium block tracking-wide">
            {TENANT_REPORTS_KPIS[2].label}
          </span>
          <div className="flex items-baseline gap-2.5 mt-2">
            <span className="text-2xl lg:text-3xl font-bold font-mono tracking-tight text-white">
              {TENANT_REPORTS_KPIS[2].value}
            </span>
            <span className="inline-flex items-center text-xs font-mono font-semibold text-emerald-400">
              <ArrowUpRight className="h-3.5 w-3.5 mr-0.5" />
              {TENANT_REPORTS_KPIS[2].deltaPercent}%
            </span>
          </div>
        </div>
        <p className="mt-2.5 text-[11px] text-zinc-500 font-mono">
          {TENANT_REPORTS_KPIS[2].comparisonText}
        </p>
      </div>

      {/* Card 4: Total Data Volume */}
      <div className="flex flex-col justify-between rounded-xl border border-zinc-700/80 bg-[#0e1320] p-5 shadow-sm hover:border-zinc-600 transition-colors">
        <div>
          <span className="text-xs text-zinc-400 font-medium block tracking-wide">
            {TENANT_REPORTS_KPIS[3].label}
          </span>
          <div className="flex items-baseline gap-2.5 mt-2">
            <span className="text-2xl lg:text-3xl font-bold font-mono tracking-tight text-white">
              {TENANT_REPORTS_KPIS[3].value}
            </span>
            <span className="inline-flex items-center text-xs font-mono font-semibold text-emerald-400">
              <ArrowUpRight className="h-3.5 w-3.5 mr-0.5" />
              {TENANT_REPORTS_KPIS[3].deltaPercent}%
            </span>
          </div>
        </div>
        <p className="mt-2.5 text-[11px] text-zinc-500 font-mono">
          {TENANT_REPORTS_KPIS[3].comparisonText}
        </p>
      </div>
    </div>
  );
};
