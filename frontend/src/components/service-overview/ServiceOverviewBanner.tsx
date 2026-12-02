"use client";

import React from "react";
import { ArrowRight } from "lucide-react";

export const ServiceOverviewBanner: React.FC = () => {
  return (
    <div className="rounded-xl border border-zinc-700/80 bg-gradient-to-r from-[#0e1320] via-[#121829] to-[#0e1320] p-5 sm:p-6 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
      <div>
        <h4 className="text-sm font-semibold text-white tracking-tight">
          Stay informed. Stay secure.
        </h4>
        <p className="mt-0.5 text-xs text-zinc-400 max-w-2xl leading-relaxed">
          The Global Honeypot Network collects and analyzes real attack data to help you understand,
          prevent, and respond to cyber threats.
        </p>
      </div>

      <div className="shrink-0 w-full sm:w-auto">
        <a
          href="#reports"
          className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-sky-600 hover:bg-sky-500 text-white px-4 py-2 text-xs font-semibold shadow-sm transition-colors cursor-pointer"
        >
          <span>View Full Report</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </a>
      </div>
    </div>
  );
};
