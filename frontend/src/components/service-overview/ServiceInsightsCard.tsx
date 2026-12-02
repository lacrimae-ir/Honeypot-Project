"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { SERVICE_INSIGHTS } from "../../data/serviceOverviewData";

export const ServiceInsightsCard: React.FC = () => {
  return (
    <div className="h-full flex-1 flex flex-col justify-between rounded-xl border border-zinc-700/80 bg-[#0e1320] p-4 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="pb-2.5 border-b border-zinc-800/80">
        <h3 className="text-xs font-semibold text-white tracking-tight">Service Insights</h3>
      </div>

      {/* 3 Insight Items */}
      <div className="my-2 space-y-3.5 flex-1 flex flex-col justify-between">
        {SERVICE_INSIGHTS.map((item) => (
          <div key={item.service} className="space-y-1.5">
            <h4 className="text-xs font-semibold text-white tracking-tight">{item.title}</h4>

            <p className="text-[11px] text-zinc-400 leading-relaxed">{item.description}</p>

            <div className="pt-0.5">
              <a
                href={`#service-${item.service.toLowerCase()}`}
                className="group inline-flex items-center gap-1 text-[11px] font-medium text-sky-400 hover:text-sky-300 transition-colors"
              >
                <span>View details</span>
                <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
