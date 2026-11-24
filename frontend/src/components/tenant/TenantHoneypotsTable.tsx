"use client";

import React from "react";
import { MoreHorizontal } from "lucide-react";
import { useTelemetry } from "@/context/TelemetryContext";

interface ContributedNode {
  id: string;
  name: string;
  service: string;
  serviceColor: string;
  type: string;
  location: string;
  flag: string;
  status: string;
  data30Days: string;
}

export const TenantHoneypotsTable: React.FC = () => {
  const { snapshot, hitCount } = useTelemetry();

  const nodeFlags: Record<string, string> = {
    Singapore: "🇸🇬",
    "United States": "🇺🇸",
    Germany: "🇩🇪",
    Brazil: "🇧🇷",
    Japan: "🇯🇵",
    "United Kingdom": "🇬🇧",
  };

  const getServiceColor = (service: string) => {
    const s = service.toLowerCase();
    if (s.includes("ssh")) return "#38bdf8";
    if (s.includes("http")) return "#34d399";
    if (s.includes("rdp")) return "#a78bfa";
    if (s.includes("telnet")) return "#f472b6";
    if (s.includes("ftp")) return "#fb923c";
    if (s.includes("mysql")) return "#22d3ee";
    return "#94a3b8";
  };

  const nodesList: ContributedNode[] = snapshot?.nodeStats
    ? Object.values(snapshot.nodeStats).map((n) => {
        const flag = nodeFlags[n.location] || "🌐";
        const serviceColor = getServiceColor(n.service);
        const dataStr = n.volumeGb > 0 ? `${n.volumeGb} GB` : "0 MB";
        const status = n.eventsCount > 0 ? "Active" : "Standby";

        return {
          id: n.id,
          name: n.name,
          service: n.service,
          serviceColor,
          type: n.type,
          location: n.location,
          flag,
          status,
          data30Days: dataStr,
        };
      })
    : [
        {
          id: "hp-01",
          name: "ssh-01",
          service: "SSH",
          serviceColor: "#38bdf8",
          type: "Low Interaction",
          location: "Singapore",
          flag: "🇸🇬",
          status: "Standby",
          data30Days: "0 MB",
        },
        {
          id: "hp-02",
          name: "web-01",
          service: "HTTP/HTTPS",
          serviceColor: "#34d399",
          type: "Low Interaction",
          location: "United States",
          flag: "🇺🇸",
          status: "Standby",
          data30Days: "0 MB",
        },
        {
          id: "hp-03",
          name: "rdp-01",
          service: "RDP",
          serviceColor: "#a78bfa",
          type: "Med Interaction",
          location: "Germany",
          flag: "🇩🇪",
          status: "Standby",
          data30Days: "0 MB",
        },
        {
          id: "hp-04",
          name: "telnet-01",
          service: "Telnet",
          serviceColor: "#f472b6",
          type: "Low Interaction",
          location: "Brazil",
          flag: "🇧🇷",
          status: "Standby",
          data30Days: "0 MB",
        },
        {
          id: "hp-05",
          name: "ftp-01",
          service: "FTP",
          serviceColor: "#fb923c",
          type: "Low Interaction",
          location: "Japan",
          flag: "🇯🇵",
          status: "Standby",
          data30Days: "0 MB",
        },
        {
          id: "hp-06",
          name: "mysql-01",
          service: "MySQL",
          serviceColor: "#22d3ee",
          type: "Low Interaction",
          location: "United Kingdom",
          flag: "🇬🇧",
          status: "Standby",
          data30Days: "0 MB",
        },
      ];

  const activeNodesCount = nodesList.filter((n) => n.status === "Active").length;

  return (
    <div className="rounded-xl border border-zinc-700/80 bg-[#0e1320] p-4.5 shadow-sm flex flex-col justify-between h-full">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-zinc-800/80">
        <div>
          <h3 className="text-xs font-semibold text-white tracking-tight">
            Your Contributed Honeypots
          </h3>
          <p className="text-[11px] text-zinc-400 mt-0.5">
            Active sensor nodes deployed under your tenant account
          </p>
        </div>
        <span
          className={`text-[10px] font-mono px-2.5 py-0.5 rounded-full border ${
            hitCount > 0
              ? "text-sky-300 bg-sky-500/10 border-sky-500/30 animate-pulse"
              : "text-zinc-400 bg-zinc-800/80 border-zinc-700"
          }`}
        >
          {activeNodesCount > 0
            ? `${activeNodesCount} / ${nodesList.length} Active`
            : `${nodesList.length} Nodes Standby`}
        </span>
      </div>

      {/* Table */}
      <div className="overflow-x-auto mt-2">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-zinc-800 text-[11px] text-zinc-400 font-mono">
              <th className="py-2.5 font-medium">Honeypot Name</th>
              <th className="py-2.5 font-medium">Service</th>
              <th className="py-2.5 font-medium">Type</th>
              <th className="py-2.5 font-medium">Location</th>
              <th className="py-2.5 font-medium">Status</th>
              <th className="py-2.5 font-medium">Data (30d)</th>
              <th className="py-2.5 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/60 font-mono">
            {nodesList.map((hp) => (
              <tr key={hp.id} className="hover:bg-zinc-800/30 transition-colors">
                <td className="py-2.5 font-semibold text-white whitespace-nowrap">{hp.name}</td>
                <td className="py-2.5 whitespace-nowrap">
                  <span
                    className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold border"
                    style={{
                      backgroundColor: `${hp.serviceColor}15`,
                      color: hp.serviceColor,
                      borderColor: `${hp.serviceColor}35`,
                    }}
                  >
                    {hp.service}
                  </span>
                </td>
                <td className="py-2.5 text-zinc-400 font-sans text-xs whitespace-nowrap">
                  {hp.type}
                </td>
                <td className="py-2.5 text-zinc-300 font-sans text-xs whitespace-nowrap">
                  <span className="mr-1.5">{hp.flag}</span>
                  {hp.location}
                </td>
                <td className="py-2.5 whitespace-nowrap">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-semibold border ${
                      hp.status === "Active"
                        ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                        : "bg-zinc-800/80 text-zinc-400 border-zinc-700"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        hp.status === "Active" ? "bg-emerald-400 animate-pulse" : "bg-zinc-500"
                      }`}
                    />
                    {hp.status}
                  </span>
                </td>
                <td className="py-2.5 font-mono text-zinc-200 whitespace-nowrap">
                  {hp.data30Days}
                </td>
                <td className="py-2.5 text-right whitespace-nowrap">
                  <button
                    type="button"
                    className="p-1 rounded text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer"
                  >
                    <MoreHorizontal className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
