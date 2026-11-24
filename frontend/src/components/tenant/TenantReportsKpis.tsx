"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { useTelemetry } from "@/context/TelemetryContext";

export const TenantReportsKpis: React.FC = () => {
  const { snapshot, hitCount } = useTelemetry();

  const totalReports = snapshot?.reports?.totalReportsCount ?? 0;
  const downloads = snapshot?.reports?.downloadsCount ?? 0;
  const dataVolume = snapshot && snapshot.totalDataGb > 0 ? `${snapshot.totalDataGb} GB` : "0 MB";
  const latestTime = snapshot?.lastHitTime ? `${snapshot.lastHitTime}` : "Awaiting Telemetry";

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
      {/* Card 1: Total Reports */}
      <div className="flex flex-col justify-between rounded-xl border border-zinc-700/80 bg-[#0e1320] p-5 shadow-sm hover:border-zinc-600 transition-colors">
        <div>
          <div className="flex items-center justify-between">
            <span className="text-xs text-zinc-400 font-medium block tracking-wide">
              Total Reports
            </span>
            {hitCount > 0 && (
              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-mono font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 animate-pulse">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />+{totalReports} Ready
              </span>
            )}
          </div>
          <div className="flex items-baseline gap-2.5 mt-2">
            <span className="text-2xl lg:text-3xl font-bold font-mono tracking-tight text-white">
              {totalReports}
            </span>
            <span className="inline-flex items-center text-xs font-mono font-semibold text-emerald-400">
              <ArrowUpRight className="h-3.5 w-3.5 mr-0.5" />
              {hitCount > 0 ? 18 : 0}%
            </span>
          </div>
        </div>
        <p className="mt-2.5 text-[11px] text-zinc-500 font-mono">
          {hitCount > 0 ? `Compiled from ${hitCount} live attacks` : "vs. previous 30 days"}
        </p>
      </div>

      {/* Card 2: Latest Report */}
      <div className="flex flex-col justify-between rounded-xl border border-zinc-700/80 bg-[#0e1320] p-5 shadow-sm hover:border-zinc-600 transition-colors">
        <div>
          <span className="text-xs text-zinc-400 font-medium block tracking-wide">
            Latest Report
          </span>
          <div className="mt-2 font-mono text-sm sm:text-base font-semibold text-white tracking-tight">
            {latestTime}
          </div>
          <div className="flex items-center gap-1 text-xs text-sky-400 hover:text-sky-300 font-medium mt-1 truncate cursor-pointer transition-colors">
            <span className="truncate">
              {totalReports > 0
                ? snapshot?.reports?.recentReports[0]?.title || "Honeypot Ingestion Digest"
                : "Awaiting Attack Simulator Events"}
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
          </div>
        </div>
        <p className="mt-2.5 text-[11px] text-zinc-500 font-mono">Automated Telemetry Pipeline</p>
      </div>

      {/* Card 3: Downloads Requested */}
      <div className="flex flex-col justify-between rounded-xl border border-zinc-700/80 bg-[#0e1320] p-5 shadow-sm hover:border-zinc-600 transition-colors">
        <div>
          <span className="text-xs text-zinc-400 font-medium block tracking-wide">
            Downloads Requested
          </span>
          <div className="flex items-baseline gap-2.5 mt-2">
            <span className="text-2xl lg:text-3xl font-bold font-mono tracking-tight text-white">
              {downloads}
            </span>
            <span className="inline-flex items-center text-xs font-mono font-semibold text-emerald-400">
              <ArrowUpRight className="h-3.5 w-3.5 mr-0.5" />
              {downloads > 0 ? 33 : 0}%
            </span>
          </div>
        </div>
        <p className="mt-2.5 text-[11px] text-zinc-500 font-mono">
          {downloads > 0 ? `${downloads} exports triggered` : "vs. previous 30 days"}
        </p>
      </div>

      {/* Card 4: Total Data Volume */}
      <div className="flex flex-col justify-between rounded-xl border border-zinc-700/80 bg-[#0e1320] p-5 shadow-sm hover:border-zinc-600 transition-colors">
        <div>
          <span className="text-xs text-zinc-400 font-medium block tracking-wide">
            Total Data Volume
          </span>
          <div className="flex items-baseline gap-2.5 mt-2">
            <span className="text-2xl lg:text-3xl font-bold font-mono tracking-tight text-white">
              {dataVolume}
            </span>
            <span className="inline-flex items-center text-xs font-mono font-semibold text-emerald-400">
              <ArrowUpRight className="h-3.5 w-3.5 mr-0.5" />
              {hitCount > 0 ? 27 : 0}%
            </span>
          </div>
        </div>
        <p className="mt-2.5 text-[11px] text-zinc-500 font-mono">
          {hitCount > 0 ? `${snapshot?.totalEvents ?? 0} ingested events` : "vs. previous 30 days"}
        </p>
      </div>
    </div>
  );
};
