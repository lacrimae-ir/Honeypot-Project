"use client";

import React from "react";
import { ArrowRight, Download, FileArchive } from "lucide-react";
import { useTelemetry } from "@/context/TelemetryContext";

interface DownloadRow {
  id: string;
  requestedOn: string;
  dataType: string;
  status: "Completed" | "Approved" | "Pending";
  actionType: "Download" | "View";
}

export const TenantDownloadRequests: React.FC = () => {
  const { snapshot } = useTelemetry();
  const downloadsCount = snapshot?.reports?.downloadsCount ?? 0;
  const lastTime = snapshot?.lastHitTime || "Just now";

  // Generate dynamic requests list when downloads have been triggered
  const requests: DownloadRow[] = [];
  if (downloadsCount > 0) {
    for (let i = 1; i <= Math.min(downloadsCount, 4); i++) {
      requests.push({
        id: `#DWL-20261030-00${i}`,
        requestedOn: lastTime,
        dataType: i === 1 ? "Threat Landscape Digest (.md)" : "Telemetry PCAP Archive (.zip)",
        status: "Completed",
        actionType: "Download",
      });
    }
  }

  return (
    <div className="rounded-xl border border-zinc-700/80 bg-[#0e1320] p-4.5 shadow-sm flex flex-col justify-between h-full">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-zinc-800/80">
        <div>
          <h3 className="text-xs font-semibold text-white tracking-tight">
            Data Download Requests
          </h3>
          <p className="text-[11px] text-zinc-400 mt-0.5">Log exports and PCAP data packages</p>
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
              <th className="py-2.5 font-medium">Request ID</th>
              <th className="py-2.5 font-medium">Requested On</th>
              <th className="py-2.5 font-medium">Data Type</th>
              <th className="py-2.5 font-medium">Status</th>
              <th className="py-2.5 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/60 font-mono">
            {requests.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-10 text-center text-zinc-500 font-mono text-xs">
                  <div className="flex flex-col items-center justify-center gap-2">
                    <FileArchive className="h-5 w-5 text-zinc-600 animate-pulse" />
                    <span>
                      No download packages requested yet. Use the Reports tab to download session
                      intelligence briefs.
                    </span>
                  </div>
                </td>
              </tr>
            ) : (
              requests.map((req) => (
                <tr key={req.id} className="hover:bg-zinc-800/30 transition-colors">
                  <td className="py-2.5 text-zinc-200 font-semibold whitespace-nowrap">{req.id}</td>
                  <td className="py-2.5 text-zinc-400 text-[11px] whitespace-nowrap">
                    {req.requestedOn}
                  </td>
                  <td className="py-2.5 text-zinc-300 font-sans text-xs whitespace-nowrap">
                    {req.dataType}
                  </td>
                  <td className="py-2.5 whitespace-nowrap">
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold border bg-emerald-500/10 text-emerald-400 border-emerald-500/30">
                      {req.status}
                    </span>
                  </td>
                  <td className="py-2.5 text-right whitespace-nowrap">
                    <button
                      type="button"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-medium bg-sky-500/10 hover:bg-sky-500/20 text-sky-400 border border-sky-500/30 transition-colors cursor-pointer"
                    >
                      <Download className="h-3 w-3" />
                      <span>Download</span>
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
