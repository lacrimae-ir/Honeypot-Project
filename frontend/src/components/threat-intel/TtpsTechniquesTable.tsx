"use client";

import React from "react";
import { useTelemetry } from "@/context/TelemetryContext";

export const TtpsTechniquesTable: React.FC = () => {
  const { snapshot } = useTelemetry();
  const ttps = snapshot?.threatIntel?.ttps || [
    { code: "T1110", name: "Brute Force", count: 0, percentage: 0 },
    { code: "T1059", name: "Command Shell", count: 0, percentage: 0 },
    { code: "T1204", name: "Malicious Execution", count: 0, percentage: 0 },
    { code: "T1041", name: "Data Exfiltration", count: 0, percentage: 0 },
    { code: "T1071", name: "C2 Communication", count: 0, percentage: 0 },
  ];

  return (
    <div className="h-full flex-1 flex flex-col justify-between rounded-xl border border-zinc-800/80 bg-[#0e1320] p-5 shadow-sm">
      {/* Header */}
      <div>
        <div className="pb-3">
          <h2 className="text-base font-semibold text-white tracking-tight">TTPs & Techniques</h2>
          <p className="mt-0.5 text-xs text-zinc-400">Most observed MITRE ATT&CK techniques</p>
        </div>

        {/* Table */}
        <div className="mt-2 overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-zinc-800/80 text-[11px] font-semibold text-zinc-400">
                <th className="pb-2 font-medium">Technique</th>
                <th className="pb-2 text-right font-medium">Count</th>
                <th className="pb-2 text-right font-medium">%</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60">
              {ttps.map((item) => (
                <tr key={item.code} className="group hover:bg-zinc-800/30 transition-colors">
                  <td className="py-2.5 pr-2">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="rounded bg-sky-950/40 px-1.5 py-0.5 font-mono text-[10px] font-bold text-sky-400 border border-sky-800/40">
                        {item.code}
                      </span>
                      <span className="text-xs font-semibold text-zinc-200 group-hover:text-white transition-colors">
                        {item.name}
                      </span>
                    </div>
                  </td>
                  <td className="py-2.5 text-right font-mono text-xs font-semibold text-zinc-200">
                    {item.count.toLocaleString()}
                  </td>
                  <td className="py-2.5 text-right font-mono text-xs font-semibold text-white">
                    {item.percentage}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
