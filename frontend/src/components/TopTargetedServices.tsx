"use client";

import React, { useState } from "react";
import { useTelemetry } from "@/context/TelemetryContext";

interface TargetedServiceConfig {
  service: string;
  port: string;
  key: string;
}

const SERVICES_CONFIG: TargetedServiceConfig[] = [
  { service: "SSH", port: "22", key: "SSH (22)" },
  { service: "HTTP", port: "80", key: "HTTP (80)" },
  { service: "HTTPS", port: "443", key: "HTTPS (443)" },
  { service: "RDP", port: "3389", key: "RDP (3389)" },
  { service: "FTP", port: "21", key: "FTP (21)" },
  { service: "Telnet", port: "23", key: "Telnet (23)" },
  { service: "Other", port: "Various", key: "Other (Various)" },
];

export const TopTargetedServices: React.FC = () => {
  const { snapshot, hitCount } = useTelemetry();
  const [hoveredService, setHoveredService] = useState<string | null>(null);

  const targetedHits = snapshot?.targetedPortHits || {};
  const counts = SERVICES_CONFIG.map((item) => targetedHits[item.key] || 0);
  const maxCount = Math.max(1, Math.max(...counts));

  return (
    <div className="flex flex-col justify-between rounded-xl border border-zinc-800/80 bg-[#0e1320] p-5 shadow-sm">
      <div>
        {/* Header */}
        <div className="pb-3 flex items-start justify-between">
          <div>
            <h2 className="text-base font-semibold text-white tracking-tight">
              Top Targeted Services
            </h2>
            <p className="mt-0.5 text-xs text-zinc-400">Observed attempts by destination port</p>
          </div>
          {hitCount > 0 ? (
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-sky-500/10 text-sky-400 border border-sky-500/30">
              Active Ports
            </span>
          ) : (
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-800 text-zinc-400 border border-zinc-700">
              0 Hits
            </span>
          )}
        </div>

        {/* Horizontal Bar Chart */}
        <div className="mt-3 space-y-2.5">
          {SERVICES_CONFIG.map((item) => {
            const count = targetedHits[item.key] || 0;
            const isHovered = hoveredService === item.service;
            const barWidthPercent = count === 0 ? 0 : (count / maxCount) * 100;

            return (
              <div
                key={item.service}
                onMouseEnter={() => setHoveredService(item.service)}
                onMouseLeave={() => setHoveredService(null)}
                className={`rounded-lg p-1.5 transition-colors cursor-pointer ${
                  isHovered ? "bg-zinc-800/40" : "hover:bg-zinc-800/20"
                }`}
              >
                {/* Labels row */}
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <div className="flex items-center gap-1.5">
                    <span className="font-semibold text-zinc-200">{item.service}</span>
                    <span className="font-mono text-[11px] text-zinc-500">({item.port})</span>
                  </div>
                  <span
                    className={`font-mono text-xs font-semibold ${count > 0 ? "text-white" : "text-zinc-500"}`}
                  >
                    {count.toLocaleString()}
                  </span>
                </div>

                {/* Progress bar container */}
                <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-800/70">
                  <div
                    style={{ width: `${barWidthPercent}%` }}
                    className={`h-full rounded-full transition-all duration-300 ${
                      isHovered
                        ? "bg-gradient-to-r from-sky-400 to-cyan-300 shadow-[0_0_8px_rgba(56,189,248,0.5)]"
                        : "bg-gradient-to-r from-sky-500/80 to-sky-400/80"
                    }`}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer Meta */}
      <div className="mt-4 pt-3 border-t border-zinc-800/70 flex items-center justify-between text-[11px] text-zinc-500">
        <span>Port Range Analysis</span>
        <span className="font-mono text-zinc-400">Layer 4/7 Traps</span>
      </div>
    </div>
  );
};
