"use client";

import React from "react";
import { ArrowRight, ShieldAlert } from "lucide-react";
import { useTelemetry } from "@/context/TelemetryContext";

export const TenantRecentEvents: React.FC = () => {
  const { snapshot } = useTelemetry();
  const alerts = snapshot?.recentAlerts || [];

  const getServiceColor = (service: string) => {
    const s = service.toLowerCase();
    if (s.includes("ssh")) return "#38bdf8";
    if (s.includes("http")) return "#34d399";
    if (s.includes("rdp")) return "#a78bfa";
    if (s.includes("telnet")) return "#f472b6";
    if (s.includes("ftp")) return "#fb923c";
    if (s.includes("mysql")) return "#22d3ee";
    return "#94a3b8";
  };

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
            {alerts.length === 0 ? (
              <tr>
                <td colSpan={4} className="py-10 text-center text-zinc-500 font-mono text-xs">
                  <div className="flex flex-col items-center justify-center gap-2">
                    <ShieldAlert className="h-5 w-5 text-zinc-600 animate-pulse" />
                    <span>
                      No attack attempts captured yet. Trigger Attack Simulator to stream live
                      telemetry.
                    </span>
                  </div>
                </td>
              </tr>
            ) : (
              alerts.slice(0, 5).map((ev) => {
                const color = getServiceColor(ev.service);
                return (
                  <tr key={ev.id} className="hover:bg-zinc-800/30 transition-colors">
                    <td className="py-2.5 text-zinc-400 text-[11px] whitespace-nowrap">
                      {ev.time}
                    </td>
                    <td className="py-2.5 whitespace-nowrap">
                      <span
                        className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold border"
                        style={{
                          backgroundColor: `${color}15`,
                          color,
                          borderColor: `${color}35`,
                        }}
                      >
                        {ev.service}
                      </span>
                    </td>
                    <td className="py-2.5 font-mono text-zinc-200 whitespace-nowrap">
                      {ev.sourceIp}
                    </td>
                    <td className="py-2.5 text-zinc-300 font-sans text-xs truncate max-w-[200px]">
                      {ev.pattern || ev.cveOrType}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
