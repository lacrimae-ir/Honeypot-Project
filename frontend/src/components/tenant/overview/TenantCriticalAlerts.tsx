"use client";

import React, { useState } from "react";
import { ShieldAlert, Check, Search, Zap, Radio } from "lucide-react";
import { useTelemetry } from "@/context/TelemetryContext";

interface FallbackAlert {
  id: string;
  time: string;
  severity: "CRITICAL" | "HIGH" | "WARNING" | "LOW";
  targetNode: string;
  sourceIp: string;
  country: string;
  countryCode?: string;
  pattern: string;
  cveOrType: string;
  isNew?: boolean;
}

const FALLBACK_ALERTS: FallbackAlert[] = [
  {
    id: "ALT-9041",
    time: "05:12:44 UTC",
    severity: "CRITICAL",
    targetNode: "ssh-01",
    sourceIp: "185.220.101.23",
    country: "DE",
    pattern: "CVE-2024-6387 RCE Exploit Payload String",
    cveOrType: "regreSSHion",
  },
  {
    id: "ALT-9039",
    time: "04:37:19 UTC",
    severity: "HIGH",
    targetNode: "web-01",
    sourceIp: "154.12.87.66",
    country: "CN",
    pattern: "Web Shell Multipart Upload (/cmd.php)",
    cveOrType: "Trojan Ingress",
  },
  {
    id: "ALT-9034",
    time: "03:21:05 UTC",
    severity: "CRITICAL",
    targetNode: "rdp-01",
    sourceIp: "103.45.67.12",
    country: "RU",
    pattern: "BlueKeep Handshake & Credential Spray",
    cveOrType: "CVE-2019-0708",
  },
  {
    id: "ALT-9028",
    time: "02:56:40 UTC",
    severity: "HIGH",
    targetNode: "telnet-01",
    sourceIp: "78.21.34.56",
    country: "BR",
    pattern: "Mirai Botnet Binary Delivery via TFTP",
    cveOrType: "Mirai Variant",
  },
  {
    id: "ALT-9021",
    time: "01:48:12 UTC",
    severity: "WARNING",
    targetNode: "ftp-01",
    sourceIp: "192.168.1.100",
    country: "US",
    pattern: "Anonymous Login Buffer Overflow Probe",
    cveOrType: "Reconnaissance",
  },
];

export const TenantCriticalAlerts: React.FC = () => {
  const { snapshot, lastAttack, latestAlertBadge, hitCount, triggerHit, isLoading } =
    useTelemetry();
  const [searchTerm, setSearchTerm] = useState("");
  const [investigatedId, setInvestigatedId] = useState<string | null>(null);

  const rawAlerts = snapshot?.recentAlerts?.length ? snapshot.recentAlerts : FALLBACK_ALERTS;

  const filtered = rawAlerts.filter(
    (a) =>
      a.pattern.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.sourceIp.includes(searchTerm) ||
      a.targetNode.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleInvestigate = (id: string) => {
    setInvestigatedId(id);
    setTimeout(() => setInvestigatedId(null), 2000);
  };

  return (
    <div className="rounded-xl border border-zinc-800/80 bg-[#0e1320] p-5 shadow-sm flex flex-col justify-between h-full">
      {/* Header with Search Input & Live Indicators */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-3 border-b border-zinc-800/60">
        <div className="flex items-center gap-2">
          <ShieldAlert className="h-4 w-4 text-rose-400" />
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-semibold text-white tracking-tight">
                Live Threat Interceptions & Alerts
              </h3>
              {hitCount > 0 ? (
                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-mono bg-sky-500/10 text-sky-400 border border-sky-500/20">
                  <Radio className="h-2.5 w-2.5 animate-pulse text-sky-400" />
                  {hitCount} hits recorded
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Live Ingest Active
                </span>
              )}
            </div>
            <p className="text-[11px] text-zinc-400 mt-0.5">
              High-priority events captured across active sensor nodes
            </p>
          </div>
        </div>

        {/* Right Action: Search filter + Quick Test Hit Button */}
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="h-3.5 w-3.5 text-zinc-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Filter IP or pattern..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full sm:w-40 rounded-lg border border-zinc-700/80 bg-zinc-900/80 pl-8 pr-3 py-1 text-xs text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-sky-500"
            />
          </div>

          <button
            type="button"
            disabled={isLoading}
            onClick={() => triggerHit()}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-sky-500/10 hover:bg-sky-500/20 border border-sky-500/30 text-sky-300 text-xs font-mono font-medium transition-colors cursor-pointer active:scale-95 disabled:opacity-50"
            title="Inject 1 Simulated Attack Hit"
          >
            <Zap className="h-3 w-3 text-sky-400" />
            <span className="hidden sm:inline">Hit</span>
          </button>
        </div>
      </div>

      {/* Alerts Table */}
      <div className="my-3 overflow-x-auto no-scrollbar">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-zinc-800/80 text-[10px] uppercase font-mono text-zinc-500">
              <th className="py-2 px-2.5 font-medium">Time (UTC)</th>
              <th className="py-2 px-2.5 font-medium">Severity</th>
              <th className="py-2 px-2.5 font-medium">Target Node</th>
              <th className="py-2 px-2.5 font-medium">Source IP</th>
              <th className="py-2 px-2.5 font-medium">Attack Pattern</th>
              <th className="py-2 px-2.5 text-right font-medium">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/50">
            {filtered.slice(0, 7).map((alert) => {
              const isDone = investigatedId === alert.id;
              const isJustIngested = alert.id === lastAttack?.id || alert.id === latestAlertBadge;

              return (
                <tr
                  key={alert.id}
                  className={`transition-colors duration-500 ${
                    isJustIngested
                      ? "bg-sky-500/15 border-l-2 border-sky-400"
                      : "hover:bg-zinc-900/40"
                  }`}
                >
                  <td className="py-2 px-2.5 font-mono text-zinc-400 text-[11px] whitespace-nowrap">
                    <span className="flex items-center gap-1.5">
                      {isJustIngested && (
                        <span className="h-1.5 w-1.5 rounded-full bg-sky-400 animate-ping" />
                      )}
                      {alert.time}
                    </span>
                  </td>
                  <td className="py-2 px-2.5 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded text-[9px] font-mono font-bold ${
                        alert.severity === "CRITICAL"
                          ? "bg-rose-500/10 text-rose-400 border border-rose-500/20"
                          : alert.severity === "HIGH"
                            ? "bg-orange-500/10 text-orange-400 border border-orange-500/20"
                            : "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                      }`}
                    >
                      {alert.severity}
                    </span>
                  </td>
                  <td className="py-2 px-2.5 font-mono text-sky-400 text-[11px] whitespace-nowrap font-medium">
                    {alert.targetNode}
                  </td>
                  <td className="py-2 px-2.5 font-mono text-zinc-300 text-[11px] whitespace-nowrap">
                    {alert.sourceIp}{" "}
                    <span className="text-[10px] text-zinc-500">
                      ({alert.country || alert.countryCode})
                    </span>
                  </td>
                  <td className="py-2 px-2.5 text-zinc-300 truncate max-w-[220px]">
                    <span className="font-medium text-white">{alert.cveOrType}</span>
                    <span className="text-zinc-500 text-[11px] ml-1.5 hidden md:inline">
                      {alert.pattern}
                    </span>
                  </td>
                  <td className="py-2 px-2.5 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => handleInvestigate(alert.id)}
                      className="px-2.5 py-1 rounded text-[11px] font-medium border border-zinc-700/80 bg-zinc-800/60 hover:bg-zinc-700/80 text-zinc-300 hover:text-white transition-colors cursor-pointer"
                    >
                      {isDone ? (
                        <span className="inline-flex items-center gap-1 text-emerald-400">
                          <Check className="h-3 w-3" /> Queued
                        </span>
                      ) : (
                        "Investigate"
                      )}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Footer Info */}
      <div className="pt-2 border-t border-zinc-800/60 flex items-center justify-between text-[11px] text-zinc-500 font-mono">
        <span>Showing latest intercepted telemetry alerts · Real-time pipeline</span>
        <span className="text-sky-400 hover:underline cursor-pointer">Open Ingest Stream →</span>
      </div>
    </div>
  );
};
