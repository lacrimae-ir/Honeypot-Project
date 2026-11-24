"use client";

import React from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Terminal,
  Globe,
  Lock,
  FileCode,
  Radio,
  Database,
  Layers,
} from "lucide-react";
import { useTelemetry } from "@/context/TelemetryContext";

interface ServiceDetailRow {
  id: string;
  name: string;
  color: string;
  attacks: number;
  changePercent: number;
}

export const ServicesDetailTable: React.FC = () => {
  const { hitCount, snapshot } = useTelemetry();
  const serviceHits = snapshot?.serviceHits || {};

  const getServiceIcon = (id: string) => {
    switch (id) {
      case "ssh":
        return <Terminal className="h-3.5 w-3.5" />;
      case "http":
      case "web":
        return <Globe className="h-3.5 w-3.5" />;
      case "rdp":
        return <Lock className="h-3.5 w-3.5" />;
      case "ftp":
        return <FileCode className="h-3.5 w-3.5" />;
      case "telnet":
        return <Radio className="h-3.5 w-3.5" />;
      case "mysql":
        return <Database className="h-3.5 w-3.5" />;
      default:
        return <Layers className="h-3.5 w-3.5" />;
    }
  };

  const rawServices = [
    { id: "ssh", name: "SSH", color: "#38bdf8", attacks: serviceHits["SSH"] || 0 },
    { id: "http", name: "HTTP/HTTPS", color: "#f97316", attacks: serviceHits["HTTP/HTTPS"] || 0 },
    { id: "rdp", name: "RDP", color: "#a855f7", attacks: serviceHits["RDP"] || 0 },
    { id: "ftp", name: "FTP", color: "#f43f5e", attacks: serviceHits["FTP"] || 0 },
    { id: "telnet", name: "Telnet", color: "#10b981", attacks: serviceHits["Telnet"] || 0 },
    {
      id: "web",
      name: "Web (HTTP/HTTPS)",
      color: "#06b6d4",
      attacks: snapshot?.targetedPortHits?.["HTTPS (443)"] || 0,
    },
    { id: "mysql", name: "MySQL", color: "#f59e0b", attacks: serviceHits["MySQL"] || 0 },
    { id: "other", name: "Other", color: "#64748b", attacks: serviceHits["Other"] || 0 },
  ];

  const services: ServiceDetailRow[] = rawServices.map((s) => ({
    ...s,
    changePercent:
      s.attacks > 0 ? (hitCount > 0 ? Math.round((s.attacks / hitCount) * 100) : 0) : 0,
  }));

  return (
    <div className="h-full flex-1 flex flex-col justify-between rounded-xl border border-zinc-700/80 bg-[#0e1320] p-4 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between pb-2.5 border-b border-zinc-800/80">
        <h3 className="text-xs font-semibold text-white tracking-tight">Services Detail</h3>
        <a
          href="#services"
          className="group inline-flex items-center gap-1 text-xs font-medium text-sky-400 hover:text-sky-300 transition-colors"
        >
          <span>View all</span>
          <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
        </a>
      </div>

      {/* Table */}
      <div className="flex-1 overflow-x-auto my-1">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-zinc-800/70 text-[11px] font-semibold text-zinc-400">
              <th className="py-2 font-medium">Service</th>
              <th className="py-2 font-medium text-right font-mono">Attacks (24h)</th>
              <th className="py-2 font-medium text-right font-mono">% Change</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/60 font-mono text-[11px]">
            {services.map((item) => (
              <tr key={item.id} className="group hover:bg-zinc-800/30 transition-colors">
                {/* Service Name & Icon */}
                <td className="py-2 font-sans font-medium text-zinc-200 group-hover:text-white">
                  <div className="flex items-center gap-2">
                    <div
                      className="flex h-5 w-5 shrink-0 items-center justify-center rounded text-white"
                      style={{ backgroundColor: `${item.color}33`, color: item.color }}
                    >
                      {getServiceIcon(item.id)}
                    </div>
                    <span className="truncate max-w-[110px]">{item.name}</span>
                  </div>
                </td>

                {/* Attacks Count */}
                <td
                  className={`py-2 text-right font-semibold ${item.attacks > 0 ? "text-white" : "text-zinc-500"}`}
                >
                  {item.attacks.toLocaleString()}
                </td>

                {/* % Change */}
                <td className="py-2 text-right">
                  <span
                    className={`inline-flex items-center font-semibold ${
                      item.attacks > 0 ? "text-rose-400" : "text-zinc-500"
                    }`}
                  >
                    <ArrowUpRight className="h-3 w-3 mr-0.5" />
                    {item.changePercent}%
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
