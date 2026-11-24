"use client";

import React, { useState } from "react";
import { Globe } from "lucide-react";
import { useTelemetry } from "@/context/TelemetryContext";

interface HeatmapRegionRow {
  region: string;
  regionKey: string;
}

const REGIONS: HeatmapRegionRow[] = [
  { region: "Asia Pacific", regionKey: "as" },
  { region: "North America", regionKey: "na" },
  { region: "Europe", regionKey: "eu" },
  { region: "Latin America", regionKey: "sa" },
  { region: "Middle East & Africa", regionKey: "af" },
];

export const ServiceHeatmapCard: React.FC = () => {
  const { hitCount, snapshot } = useTelemetry();
  const [hoveredCell, setHoveredCell] = useState<{
    region: string;
    service: string;
    val: number;
  } | null>(null);

  const continentHits = snapshot?.continentHits || {};
  const serviceHits = snapshot?.serviceHits || {};

  const columns = [
    { key: "ssh", label: "SSH", serviceKey: "SSH" },
    { key: "http", label: "HTTP/HTTPS", serviceKey: "HTTP/HTTPS" },
    { key: "rdp", label: "RDP", serviceKey: "RDP" },
    { key: "ftp", label: "FTP", serviceKey: "FTP" },
    { key: "telnet", label: "Telnet", serviceKey: "Telnet" },
    { key: "mysql", label: "MySQL", serviceKey: "MySQL" },
    { key: "other", label: "Other", serviceKey: "Other" },
  ] as const;

  // Compute intensity 0-10 dynamically based on real hits
  const getCellIntensity = (regionKey: string, serviceKey: string): number => {
    if (hitCount === 0) return 0;
    const rHits = continentHits[regionKey] || 0;
    const sHits = serviceHits[serviceKey] || 0;
    if (rHits === 0 || sHits === 0) return 0;
    const combined = Math.min(10, Math.ceil(((rHits + sHits) / Math.max(1, hitCount * 0.4)) * 5));
    return Math.max(1, combined);
  };

  const getCellColor = (val: number) => {
    if (val === 0) return "bg-zinc-900/40 text-zinc-600";
    if (val >= 9) return "bg-amber-400 text-black";
    if (val >= 7) return "bg-rose-500 text-white";
    if (val >= 5) return "bg-purple-600 text-white";
    if (val >= 3) return "bg-indigo-600 text-white";
    return "bg-sky-900/60 text-zinc-300";
  };

  return (
    <div className="h-full flex-1 flex flex-col justify-between rounded-xl border border-zinc-700/80 bg-[#0e1320] p-4 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="pb-2.5 border-b border-zinc-800/80 flex items-center justify-between">
        <div>
          <h3 className="text-xs font-semibold text-white tracking-tight">Service Heatmap</h3>
          <p className="mt-0.5 text-[11px] text-zinc-400">Attack intensity by service and region</p>
        </div>
        {hitCount > 0 ? (
          <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-sky-500/10 text-sky-400 border border-sky-500/30">
            Live Grid
          </span>
        ) : (
          <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-zinc-800 text-zinc-400 border border-zinc-700">
            Baseline 0
          </span>
        )}
      </div>

      {/* Heatmap Matrix Grid */}
      <div className="flex-1 overflow-x-auto my-2">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr>
              <th className="py-1.5 pr-2 text-[10px] text-zinc-400 font-medium w-28">
                {/* Region Column */}
              </th>
              {columns.map((col) => (
                <th
                  key={col.key}
                  className="py-1.5 px-1 text-center font-mono text-[9px] font-semibold text-zinc-400 whitespace-nowrap"
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/40">
            {REGIONS.map((row) => (
              <tr key={row.region} className="group hover:bg-zinc-800/20">
                {/* Region Label */}
                <td className="py-1.5 pr-2 whitespace-nowrap text-[11px] font-medium text-zinc-300">
                  <div className="flex items-center gap-1.5">
                    <Globe className="h-3 w-3 text-zinc-500" />
                    <span>{row.region}</span>
                  </div>
                </td>

                {/* Intensity Cells */}
                {columns.map((col) => {
                  const val = getCellIntensity(row.regionKey, col.serviceKey);
                  return (
                    <td key={col.key} className="p-0.5 text-center">
                      <div
                        onMouseEnter={() =>
                          setHoveredCell({
                            region: row.region,
                            service: col.label,
                            val,
                          })
                        }
                        onMouseLeave={() => setHoveredCell(null)}
                        className={`h-5 w-full rounded flex items-center justify-center font-mono text-[9.5px] font-bold transition-transform hover:scale-105 cursor-pointer shadow-xs ${getCellColor(
                          val
                        )}`}
                      >
                        {val >= 5 ? val : ""}
                      </div>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer: Legend Spectrum Bar */}
      <div className="pt-2 border-t border-zinc-800/80 flex items-center justify-between text-[10px] font-mono text-zinc-400">
        <span>Low</span>
        <div className="flex-1 h-1.5 rounded-full bg-gradient-to-r from-zinc-900 via-indigo-600 via-rose-500 to-amber-400 mx-3 shadow-inner" />
        <span className="text-amber-400">High</span>
      </div>

      {hoveredCell && (
        <div className="text-[10px] font-mono text-sky-400 text-center pt-1">
          {hoveredCell.region} &bull; {hoveredCell.service}: Intensity {hoveredCell.val}/10
        </div>
      )}
    </div>
  );
};
