"use client";

import React, { useState } from "react";
import { Download, Calendar, HardDrive, FileText, Shield, CheckCircle2 } from "lucide-react";

export const TenantFeaturedReportCard: React.FC = () => {
  const [downloading, setDownloading] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  const handleDownload = () => {
    setDownloading(true);
    setTimeout(() => {
      setDownloading(false);
      setDownloaded(true);
      setTimeout(() => setDownloaded(false), 3000);
    }, 1200);
  };

  return (
    <div className="flex flex-col rounded-xl border border-zinc-800/80 bg-[#0e1320] p-5 shadow-sm">
      {/* Header */}
      <div className="pb-3 flex items-center justify-between">
        <h2 className="text-base font-semibold text-white tracking-tight">Featured Report</h2>
        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-sky-500/10 text-sky-400 border border-sky-500/30">
          QUARTERLY
        </span>
      </div>

      {/* Content: Compact Cover Preview + Wrapped Details */}
      <div className="mt-3 flex gap-3.5 sm:gap-4">
        {/* Document Cover Visual - Proportional & Compact */}
        <div className="relative w-28 sm:w-32 h-40 sm:h-44 shrink-0 rounded-lg overflow-hidden border border-zinc-700/80 bg-gradient-to-b from-[#11192e] via-[#0b101f] to-[#080c18] p-2.5 flex flex-col justify-between shadow-lg">
          {/* Ambient Background Grid / Glow */}
          <div className="absolute inset-0 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:10px_10px] opacity-25" />
          <div className="absolute -top-6 -right-6 w-20 h-20 bg-sky-500/20 rounded-full blur-xl pointer-events-none" />

          <div className="relative z-10 flex items-center justify-between">
            <Shield className="h-3.5 w-3.5 text-sky-400" />
            <span className="text-[8px] font-mono text-zinc-400">Q3 2026</span>
          </div>

          <div className="relative z-10 text-center my-auto px-1">
            <span className="text-[9px] font-bold text-white tracking-wider uppercase block leading-tight">
              Global Honeypot
            </span>
            <span className="text-[7.5px] text-sky-400 font-mono tracking-widest uppercase block mt-0.5">
              Threat Landscape
            </span>
          </div>

          <div className="relative z-10 flex items-center justify-between text-[7.5px] text-zinc-400 border-t border-zinc-800/80 pt-1.5 font-mono">
            <span>CYBERSHIELD</span>
            <span>1.2 GB</span>
          </div>
        </div>

        {/* Details - Fully responsive without clipping */}
        <div className="flex-1 min-w-0 flex flex-col justify-between">
          <div>
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium bg-purple-500/15 text-purple-300 border border-purple-500/30">
              Threat Intelligence
            </span>

            <h3 className="text-xs sm:text-sm font-bold text-white mt-1.5 leading-snug break-words">
              Global Honeypot Threat Landscape Q3 2026
            </h3>

            <p className="text-[11px] text-zinc-400 mt-1.5 leading-relaxed break-words line-clamp-3">
              An in-depth analysis of attack trends, threat actors, and emerging threats observed
              across our global honeypot network.
            </p>
          </div>

          {/* Metadata Chips */}
          <div className="flex flex-wrap items-center gap-2 mt-2 pt-2 border-t border-zinc-800/70 text-[10.5px] text-zinc-400 font-mono">
            <div className="flex items-center gap-1">
              <Calendar className="h-3 w-3 text-zinc-400" />
              <span>Oct 30, 2026</span>
            </div>
            <div className="flex items-center gap-1">
              <HardDrive className="h-3 w-3 text-zinc-400" />
              <span>1.2 GB</span>
            </div>
            <div className="flex items-center gap-1">
              <FileText className="h-3 w-3 text-rose-400" />
              <span className="text-rose-300 font-semibold">PDF</span>
            </div>
          </div>
        </div>
      </div>

      {/* Primary CTA Button - Positioned immediately under content with clean mt-4 */}
      <div className="mt-4">
        <button
          onClick={handleDownload}
          disabled={downloading}
          className={`w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer shadow-md ${
            downloaded
              ? "bg-emerald-600 text-white shadow-emerald-500/20"
              : "bg-gradient-to-r from-sky-500 to-cyan-500 hover:from-sky-400 hover:to-cyan-400 text-white shadow-sky-500/25 active:scale-[0.99]"
          }`}
        >
          {downloading ? (
            <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
          ) : downloaded ? (
            <CheckCircle2 className="h-4 w-4" />
          ) : (
            <Download className="h-4 w-4" />
          )}
          <span>
            {downloading
              ? "Preparing Download..."
              : downloaded
                ? "Downloaded to Computer"
                : "Download Report"}
          </span>
        </button>
      </div>
    </div>
  );
};
