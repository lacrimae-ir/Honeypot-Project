"use client";

import React, { useState } from "react";
import { Globe } from "lucide-react";
import { SERVICE_HEATMAP_DATA } from "../../data/serviceOverviewData";

export const ServiceHeatmapCard: React.FC = () => {
  const [hoveredCell, setHoveredCell] = useState<{
    region: string;
    service: string;
    val: number;
  } | null>(null);

  const columns = [
    { key: "ssh", label: "SSH" },
    { key: "http", label: "HTTP/HTTPS" },
    { key: "rdp", label: "RDP" },
    { key: "ftp", label: "FTP" },
    { key: "telnet", label: "Telnet" },
    { key: "mysql", label: "MySQL" },
    { key: "other", label: "Other" },
  ] as const;

  const getCellColor = (val: number) => {
    switch (val) {
      case 10:
        return "bg-amber-400 text-black"; // Peak
      case 9:
        return "bg-rose-500 text-white"; // Very High
      case 8:
        return "bg-pink-600 text-white"; // High
      case 7:
        return "bg-purple-600 text-white";
      case 6:
        return "bg-indigo-600 text-white";
      case 5:
        return "bg-indigo-800/80 text-zinc-200";
      case 4:
        return "bg-sky-900/60 text-zinc-300";
      case 3:
        return "bg-blue-950/80 text-zinc-400";
      case 2:
        return "bg-zinc-900 text-zinc-500";
      default:
        return "bg-zinc-900/50 text-zinc-600";
    }
  };

  return (
    <div className="h-full flex-1 flex flex-col justify-between rounded-xl border border-zinc-700/80 bg-[#0e1320] p-4 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="pb-2.5 border-b border-zinc-800/80">
        <h3 className="text-xs font-semibold text-white tracking-tight">Service Heatmap</h3>
        <p className="mt-0.5 text-[11px] text-zinc-400">Attack intensity by service and region</p>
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
            {SERVICE_HEATMAP_DATA.map((row) => (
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
                  const val = row.values[col.key];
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
                        {val >= 7 ? val : ""}
                      </div>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer: Hover tooltip or Legend Spectrum Bar */}
      <div className="pt-2 border-t border-zinc-800/80 flex items-center justify-between text-[10px] font-mono text-zinc-400">
        <span>Low</span>
        <div className="flex-1 h-1.5 rounded-full bg-gradient-to-r from-blue-950 via-indigo-600 via-rose-500 to-amber-400 mx-3 shadow-inner" />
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
