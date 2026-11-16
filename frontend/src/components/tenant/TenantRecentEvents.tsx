"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { TENANT_RECENT_EVENTS } from "../../data/tenantData";

export const TenantRecentEvents: React.FC = () => {
  return (
    <div className="rounded-xl border border-zinc-700/80 bg-[#0e1320] p-4.5 shadow-sm flex flex-col justify-between h-full">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-zinc-800/80">
        <div>
          <h3 className="text-xs font-semibold text-white tracking-tight">
            Recent Honeypot Events
          </h3>
          <p className="text-[11px] text-zinc-400 mt-0.5">
            Latest attack attempts captured by tenant nodes
          </p>
        </div>
        <button
          type="button"
          className="inline-flex items-center gap-1 text-xs text-sky-400 hover:text-sky-300 font-mono transition-colors cursor-pointer"
        >
          <span>View all</span>
          <ArrowRight className="h-3 w-3" />
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto mt-2">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-zinc-800 text-[11px] text-zinc-400 font-mono">
              <th className="py-2.5 font-medium">Time (UTC)</th>
              <th className="py-2.5 font-medium">Service</th>
              <th className="py-2.5 font-medium">Source IP</th>
              <th className="py-2.5 font-medium">Event</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/60 font-mono">
            {TENANT_RECENT_EVENTS.map((ev) => (
              <tr key={ev.id} className="hover:bg-zinc-800/30 transition-colors">
                <td className="py-2.5 text-zinc-400 text-[11px] whitespace-nowrap">{ev.timeUtc}</td>
                <td className="py-2.5 whitespace-nowrap">
                  <span
                    className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold border"
                    style={{
                      backgroundColor: `${ev.serviceColor}15`,
                      color: ev.serviceColor,
                      borderColor: `${ev.serviceColor}35`,
                    }}
                  >
                    {ev.service}
                  </span>
                </td>
                <td className="py-2.5 font-mono text-zinc-200 whitespace-nowrap">{ev.sourceIp}</td>
                <td className="py-2.5 text-zinc-300 font-sans text-xs truncate max-w-[200px]">
                  {ev.eventDescription}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
