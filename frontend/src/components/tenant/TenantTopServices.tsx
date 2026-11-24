"use client";

import React from "react";
import { useTelemetry } from "@/context/TelemetryContext";

interface TopServiceItem {
  id: string;
  name: string;
  volumeGb: number;
  percentage: number;
  color: string;
}

export const TenantTopServices: React.FC = () => {
  const { snapshot, hitCount } = useTelemetry();

  const totalGb = snapshot ? snapshot.totalDataGb : 0;

  const rawServices: Array<{ id: string; name: string; hitKey: string; color: string }> = [
    { id: "ssh", name: "SSH", hitKey: "SSH", color: "#38bdf8" },
    { id: "http_https", name: "HTTP/HTTPS", hitKey: "HTTP/HTTPS", color: "#34d399" },
    { id: "rdp", name: "RDP", hitKey: "RDP", color: "#a78bfa" },
    { id: "telnet", name: "Telnet", hitKey: "Telnet", color: "#f472b6" },
    { id: "ftp", name: "FTP", hitKey: "FTP", color: "#fb923c" },
    { id: "mysql", name: "MySQL", hitKey: "MySQL", color: "#22d3ee" },
  ];

  const items: TopServiceItem[] = rawServices.map((svc) => {
    const hits =
      (snapshot?.serviceHits?.[svc.hitKey] ?? 0) +
      (svc.id === "http_https" ? (snapshot?.serviceHits?.["Web (HTTP/HTTPS)"] ?? 0) : 0);
    const percentage = hitCount > 0 ? Math.round((hits / hitCount) * 100) : 0;
    const volumeGb = totalGb > 0 ? Number(((totalGb * percentage) / 100).toFixed(2)) : 0;

    return {
      id: svc.id,
      name: svc.name,
      volumeGb,
      percentage,
      color: svc.color,
    };
  });

  return (
    <div className="rounded-xl border border-zinc-700/80 bg-[#0e1320] p-4.5 shadow-sm flex flex-col justify-between h-full">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xs font-semibold text-white tracking-tight">
            Top Contributing Services
          </h3>
          <p className="text-[11px] text-zinc-400 mt-0.5">Ranked by data volume ingested</p>
        </div>
        <span className="text-[10px] font-mono text-zinc-500">Data Volume</span>
      </div>

      {/* Progress Bars List */}
      <div className="mt-3 space-y-2.5 flex-1 flex flex-col justify-between">
        {items.map((svc) => (
          <div key={svc.id} className="flex items-center gap-3 text-xs">
            {/* Service Name */}
            <div className="w-20 truncate shrink-0 font-medium text-zinc-300">{svc.name}</div>

            {/* Progress Bar Track */}
            <div className="flex-1 h-2 rounded-full bg-zinc-800/80 overflow-hidden relative">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${svc.percentage}%`,
                  backgroundColor: svc.color,
                }}
              />
            </div>

            {/* Metrics */}
            <div className="shrink-0 flex items-center justify-end gap-2 w-28 text-right font-mono text-[11px]">
              <span className="text-white font-semibold">{svc.volumeGb} GB</span>
              <span className="text-zinc-400 w-8 text-right">{svc.percentage}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
