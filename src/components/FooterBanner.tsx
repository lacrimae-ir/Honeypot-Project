"use client";

import React from "react";
import { ArrowRight, ShieldCheck } from "lucide-react";

export const FooterBanner: React.FC = () => {
  return (
    <footer className="w-full space-y-4 pt-2">
      {/* Callout Card Banner */}
      <div className="rounded-xl border border-zinc-800/80 bg-gradient-to-r from-[#0e1320] via-zinc-900/40 to-[#0e1320] p-4 sm:p-5 shadow-sm">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-4 w-4 text-sky-400 shrink-0" />
            <p className="text-xs sm:text-sm italic text-zinc-300">
              &ldquo;Every attack tells a story. Explore the data. Understand the threats. Build a
              safer digital world.&rdquo;
            </p>
          </div>

          <a
            href="#reports"
            className="group inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400 hover:text-sky-300 transition-colors whitespace-nowrap self-start sm:self-auto"
          >
            <span>View Full Report</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>

      {/* Page-Level Footer Metadata */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between px-1 text-xs text-zinc-500 font-mono">
        <div className="flex items-center gap-2">
          <span>Global Honeypot Network</span>
          <span className="text-zinc-700">/</span>
          <span className="text-zinc-400">Overview</span>
        </div>
        <div className="flex items-center gap-3">
          <span>All timestamps in UTC</span>
          <span className="text-zinc-700">•</span>
          <span>Sensor Protocol v1.4</span>
        </div>
      </div>
    </footer>
  );
};
