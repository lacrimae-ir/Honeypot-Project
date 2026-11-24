"use client";

import React, { useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";
import { useTelemetry } from "@/context/TelemetryContext";
import { HONEYPOT_SERVICES } from "../data/mockData";

export const HoneypotServicesTable: React.FC = () => {
  const { snapshot } = useTelemetry();
  const [searchTerm, setSearchTerm] = useState("");

  const targetedHits = snapshot?.targetedPortHits || {};

  const servicesData = HONEYPOT_SERVICES.map((s) => {
    let count = 0;
    if (s.port === "22") count = targetedHits["SSH (22)"] || 0;
    else if (s.port === "80") count = targetedHits["HTTP (80)"] || 0;
    else if (s.port === "443") count = targetedHits["HTTPS (443)"] || 0;
    else if (s.port === "3389") count = targetedHits["RDP (3389)"] || 0;
    else if (s.port === "21") count = targetedHits["FTP (21)"] || 0;
    else if (s.port === "23") count = targetedHits["Telnet (23)"] || 0;
    else count = targetedHits["Other (Various)"] || 0;

    return {
      ...s,
      attacks24h: count,
      vsPrevious24h: count > 0 ? s.vsPrevious24h : 0,
    };
  });

  const filteredServices = servicesData.filter(
    (s) =>
      s.service.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.port.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Render SVG Sparkline component
  const renderSparkline = (data: number[], color = "#38bdf8") => {
    const width = 120;
    const height = 28;
    const min = Math.min(...data);
    const max = Math.max(...data);
    const range = max - min || 1;

    const points = data.map((val, idx) => {
      const x = (idx / (data.length - 1)) * (width - 8) + 4;
      const y = height - 4 - ((val - min) / range) * (height - 8);
      return `${x},${y}`;
    });

    const pathD = `M ${points.join(" L ")}`;

    return (
      <svg viewBox={`0 0 ${width} ${height}`} className="h-7 w-28 overflow-visible select-none">
        <path
          d={pathD}
          fill="none"
          stroke={color}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* End dot */}
        {points.length > 0 && (
          <circle
            cx={points[points.length - 1].split(",")[0]}
            cy={points[points.length - 1].split(",")[1]}
            r="2.5"
            fill={color}
          />
        )}
      </svg>
    );
  };

  return (
    <div className="w-full rounded-xl border border-zinc-800/80 bg-[#0e1320] shadow-sm overflow-hidden">
      {/* Table Header Section */}
      <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between border-b border-zinc-800/80">
        <div>
          <h2 className="text-base font-semibold text-white tracking-tight">Honeypot Services</h2>
          <p className="mt-0.5 text-xs text-zinc-400">
            All services are real, isolated and monitored
          </p>
        </div>

        {/* Quick Search */}
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-zinc-500" />
          <input
            type="text"
            placeholder="Search service or port..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-lg border border-zinc-800 bg-zinc-900/90 pl-8 pr-3 py-1.5 text-xs text-zinc-200 placeholder-zinc-500 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500 transition-colors"
          />
        </div>
      </div>

      {/* Table Content */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-zinc-800/70 bg-zinc-900/40 text-[11px] font-medium text-zinc-400 uppercase tracking-wider">
              <th scope="col" className="px-5 py-3">
                Service
              </th>
              <th scope="col" className="px-5 py-3">
                Port
              </th>
              <th scope="col" className="px-5 py-3">
                Attacks (24h)
              </th>
              <th scope="col" className="px-5 py-3">
                vs. previous 24h
              </th>
              <th scope="col" className="px-5 py-3">
                Activity
              </th>
              <th scope="col" className="px-5 py-3 text-right">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/60">
            {filteredServices.map((row) => {
              return (
                <tr key={row.service} className="transition-colors hover:bg-zinc-800/25">
                  {/* Service Name */}
                  <td className="px-5 py-3.5 font-semibold text-white whitespace-nowrap">
                    {row.service}
                  </td>

                  {/* Port Badge */}
                  <td className="px-5 py-3.5 whitespace-nowrap">
                    <span className="font-mono text-xs rounded bg-zinc-800/80 px-2 py-0.5 text-zinc-300 border border-zinc-700/60">
                      {row.port}
                    </span>
                  </td>

                  {/* Attacks (24h) */}
                  <td className="px-5 py-3.5 font-mono text-xs font-bold text-zinc-100 whitespace-nowrap">
                    {row.attacks24h.toLocaleString()}
                  </td>

                  {/* Delta */}
                  <td className="px-5 py-3.5 whitespace-nowrap">
                    <div className="inline-flex items-center gap-0.5 font-mono font-semibold text-rose-400">
                      <ArrowUpRight className="h-3 w-3 stroke-[2.5]" />
                      <span>{row.vsPrevious24h}%</span>
                    </div>
                  </td>

                  {/* Sparkline Activity */}
                  <td className="px-5 py-3.5 whitespace-nowrap">
                    {renderSparkline(row.sparklineData)}
                  </td>

                  {/* Status Indicator */}
                  <td className="px-5 py-3.5 text-right whitespace-nowrap">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-950/40 px-2.5 py-0.5 text-[11px] font-medium text-emerald-400 border border-emerald-500/20">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      {row.status}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
