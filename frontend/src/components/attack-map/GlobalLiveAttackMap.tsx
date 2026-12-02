"use client";

import React, { useState } from "react";
import { Shield, Plus, Minus, RotateCcw } from "lucide-react";
import { useTelemetry } from "@/context/TelemetryContext";
import { ThreatMapCanvas } from "../common/ThreatMapCanvas";

export const GlobalLiveAttackMap: React.FC = () => {
  const { snapshot, hitCount } = useTelemetry();
  const [zoomLevel, setZoomLevel] = useState(1);
  const [activeProtocol, setActiveProtocol] = useState<string | null>(null);

  const protocols = [
    { name: "Web", color: "#f43f5e" },
    { name: "SSH", color: "#f97316" },
    { name: "RDP", color: "#a855f7" },
    { name: "FTP", color: "#38bdf8" },
    { name: "Telnet", color: "#10b981" },
    { name: "Other", color: "#94a3b8" },
  ];

  const handleZoomIn = () => setZoomLevel((prev) => Math.min(prev + 0.2, 1.6));
  const handleZoomOut = () => setZoomLevel((prev) => Math.max(prev - 0.2, 0.8));
  const handleResetZoom = () => setZoomLevel(1);

  return (
    <div className="h-full flex-1 flex flex-col justify-between rounded-xl border border-zinc-700/80 bg-[#0e1320] p-5 shadow-sm">
      {/* Header */}
      <div className="flex items-start justify-between pb-3">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-400">
            <Shield className="h-4.5 w-4.5" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-white tracking-tight">Global Attack Map</h2>
            <p className="mt-0.5 text-xs text-zinc-400">
              Live visualization of cyber attacks targeting our honeypot services
            </p>
          </div>
        </div>
      </div>

      {/* Threat Map Canvas (Dotted World Map) */}
      <div className="my-2 flex-1 flex flex-col">
        <ThreatMapCanvas
          snapshot={snapshot}
          hitCount={hitCount}
          zoomLevel={zoomLevel}
          activeProtocolFilter={activeProtocol}
          containerHeightClass="flex-1 min-h-[380px]"
        />
      </div>

      {/* Map Bottom Legend & Zoom Controls */}
      <div className="mt-3 pt-3 border-t border-zinc-800/80 flex flex-wrap items-center justify-between gap-3 text-xs z-10">
        {/* Protocol Legend Filter */}
        <div className="flex flex-wrap items-center gap-3">
          {protocols.map((proto) => {
            const isActive = activeProtocol === proto.name;
            return (
              <button
                key={proto.name}
                type="button"
                onClick={() => setActiveProtocol(isActive ? null : proto.name)}
                className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[11px] font-medium transition-all cursor-pointer ${
                  isActive
                    ? "bg-zinc-800 text-white ring-1 ring-zinc-600"
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
                title={`Filter ${proto.name} protocol`}
              >
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: proto.color }} />
                <span>{proto.name}</span>
              </button>
            );
          })}
          {activeProtocol && (
            <button
              type="button"
              onClick={() => setActiveProtocol(null)}
              className="text-[10px] text-zinc-500 hover:text-sky-400 font-mono transition-colors cursor-pointer"
            >
              Reset filter
            </button>
          )}
        </div>

        {/* Zoom Buttons */}
        <div className="flex items-center gap-1 rounded-lg border border-zinc-800 bg-[#0b0d12] p-1 shadow-sm">
          <button
            type="button"
            onClick={handleZoomIn}
            className="p-1 rounded text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer"
            title="Zoom In"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={handleZoomOut}
            className="p-1 rounded text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer"
            title="Zoom Out"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={handleResetZoom}
            className="p-1 rounded text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer"
            title="Reset Zoom"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
