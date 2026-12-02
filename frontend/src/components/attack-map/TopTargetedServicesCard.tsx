"use client";

import React from "react";
import { Server } from "lucide-react";
import { useTelemetry } from "@/context/TelemetryContext";

export const TopTargetedServicesCard: React.FC = () => {
  const { snapshot, hitCount } = useTelemetry();

  const servicesConfig = [
    { service: "SSH", port: "22", portKey: "SSH (22)", barColor: "#38bdf8" },
    { service: "HTTP", port: "80", portKey: "HTTP (80)", barColor: "#0284c7" },
    { service: "HTTPS", port: "443", portKey: "HTTPS (443)", barColor: "#06b6d4" },
    { service: "RDP", port: "3389", portKey: "RDP (3389)", barColor: "#f43f5e" },
    { service: "FTP", port: "21", portKey: "FTP (21)", barColor: "#f59e0b" },
    { service: "Telnet", port: "23", portKey: "Telnet (23)", barColor: "#10b981" },
  ];

  const items = servicesConfig.map((cfg) => {
    const attacks = snapshot?.targetedPortHits?.[cfg.portKey] ?? 0;
    const percentage = hitCount > 0 ? Math.round((attacks / hitCount) * 100) : 0;
    return {
      service: cfg.service,
      port: cfg.port,
      attacks,
      percentage,
      barColor: cfg.barColor,
    };
  });

  return (
    <div className="h-full flex-1 flex flex-col justify-between rounded-xl border border-zinc-700/80 bg-[#0e1320] p-4.5 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-zinc-800/80">
        <div className="flex items-center gap-2">
          <Server className="h-4 w-4 text-sky-400" />
          <h3 className="text-xs font-semibold text-white tracking-tight">Top Targeted Services</h3>
        </div>
        {hitCount > 0 && (
          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-sky-500/20 text-sky-300 border border-sky-500/40 animate-pulse">
            Active
          </span>
        )}
      </div>

      {/* Rows */}
      <div className="mt-3 space-y-3 flex-1 flex flex-col justify-between">
        {items.map((item) => (
          <div key={item.service} className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-zinc-300">
                {item.service}{" "}
                {item.port !== "-" && (
                  <span className="text-[11px] text-zinc-500 font-mono">({item.port})</span>
                )}
              </span>

              <div className="flex items-center gap-2 font-mono text-[11px]">
                <span className="text-zinc-400">{item.percentage}%</span>
                <span className="text-white font-semibold">{item.attacks.toLocaleString()}</span>
              </div>
            </div>

            {/* Progress bar */}
            <div className="w-full h-1.5 rounded-full bg-zinc-800/80 overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${item.percentage}%`,
                  backgroundColor: item.barColor,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
