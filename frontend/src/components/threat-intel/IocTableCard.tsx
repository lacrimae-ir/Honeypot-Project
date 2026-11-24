"use client";

import React, { useState } from "react";
import { Download, Copy, Check, ArrowRight } from "lucide-react";
import { useTelemetry } from "@/context/TelemetryContext";

export const IocTableCard: React.FC = () => {
  const [activeIocTab, setActiveIocTab] = useState<"ip" | "domain" | "hash" | "url">("ip");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const { snapshot } = useTelemetry();

  const tabs = [
    { id: "ip", label: "IP Addresses" },
    { id: "domain", label: "Domains" },
    { id: "hash", label: "Hashes" },
    { id: "url", label: "URLs" },
  ] as const;

  const allIocs = snapshot?.threatIntel?.iocs || [];
  const filteredIocs = allIocs.filter((item) => item.type === activeIocTab);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleExportCsv = () => {
    const headers = "Type,Indicator,Country,CountryCode,LastSeenUTC,Attempts\n";
    const rows = filteredIocs
      .map(
        (i) =>
          `"${i.type}","${i.value}","${i.country || "Worldwide"}","${i.countryCode || "WW"}","${i.lastSeen}",${i.attempts}`
      )
      .join("\n");
    const blob = new Blob([headers + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute(
      "download",
      `iocs-${activeIocTab}-${new Date().toISOString().slice(0, 10)}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const getTabTypeName = () => {
    switch (activeIocTab) {
      case "ip":
        return "IP addresses";
      case "domain":
        return "domains";
      case "hash":
        return "hashes";
      case "url":
        return "URLs";
    }
  };

  return (
    <div className="rounded-xl border border-zinc-800/80 bg-[#0e1320] p-5 shadow-sm">
      {/* Header with Title and Export CSV Button */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-3">
        <div>
          <h2 className="text-base font-semibold text-white tracking-tight">
            Top Indicators of Compromise (IOCs)
          </h2>
          <p className="mt-0.5 text-xs text-zinc-400">
            Validated malicious artifacts ready for SIEM ingestion & blocking
          </p>
        </div>

        <button
          onClick={handleExportCsv}
          className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-lg border border-zinc-700/80 bg-zinc-800/60 px-3 py-1.5 text-xs font-medium text-zinc-200 hover:bg-zinc-700 hover:text-white transition-colors cursor-pointer shadow-sm"
        >
          <Download className="h-3.5 w-3.5 text-zinc-400" />
          <span>Export CSV</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-zinc-800/80 pt-1 pb-3 overflow-x-auto">
        {tabs.map((tab) => {
          const isActive = activeIocTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveIocTab(tab.id)}
              className={`px-3 py-1 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                isActive
                  ? "bg-sky-500/10 text-sky-400 border border-sky-500/20 font-semibold"
                  : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/40"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Table */}
      <div className="overflow-x-auto mt-2">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-zinc-800/80 text-[11px] font-semibold text-zinc-400">
              <th className="py-2.5 font-medium">
                {activeIocTab === "ip"
                  ? "IP Address"
                  : activeIocTab === "domain"
                    ? "Domain"
                    : activeIocTab === "hash"
                      ? "File Hash (SHA256)"
                      : "Target URL"}
              </th>
              <th className="py-2.5 font-medium">Country</th>
              <th className="py-2.5 font-medium">Last Seen (UTC)</th>
              <th className="py-2.5 text-right font-medium">Attempts ↓</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/60 font-mono text-xs">
            {filteredIocs.length === 0 ? (
              <tr>
                <td colSpan={4} className="py-8 text-center text-zinc-500 font-sans">
                  <div className="flex flex-col items-center justify-center gap-1.5">
                    <span className="inline-block w-2 h-2 rounded-full bg-cyan-500/40 animate-ping mb-1" />
                    <p className="text-xs font-medium text-zinc-400">
                      No {getTabTypeName()} recorded
                    </p>
                    <p className="text-[11px] text-zinc-500">
                      IOCs are harvested dynamically from incoming simulator attacks
                    </p>
                  </div>
                </td>
              </tr>
            ) : (
              filteredIocs.map((ioc) => {
                const isCopied = copiedId === ioc.id;

                return (
                  <tr key={ioc.id} className="group hover:bg-zinc-800/30 transition-colors">
                    {/* Indicator with Copy Icon */}
                    <td className="py-3 pr-4 font-semibold text-zinc-200">
                      <div className="flex items-center gap-2 max-w-md">
                        <span className="truncate group-hover:text-sky-300 transition-colors">
                          {ioc.value}
                        </span>
                        <button
                          onClick={() => handleCopy(ioc.id, ioc.value)}
                          className="opacity-0 group-hover:opacity-100 p-1 hover:bg-zinc-700/60 rounded text-zinc-400 hover:text-white transition-all cursor-pointer"
                          title="Copy indicator"
                        >
                          {isCopied ? (
                            <Check className="h-3 w-3 text-emerald-400" />
                          ) : (
                            <Copy className="h-3 w-3" />
                          )}
                        </button>
                      </div>
                    </td>

                    {/* Country */}
                    <td className="py-3 pr-4 text-zinc-300 font-sans">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center justify-center h-4 w-5 rounded bg-zinc-800 border border-zinc-700/80 text-[9px] font-mono font-bold text-zinc-300">
                          {ioc.countryCode || "WW"}
                        </span>
                        <span className="text-xs">{ioc.country || "Worldwide"}</span>
                      </div>
                    </td>

                    {/* Last Seen */}
                    <td className="py-3 pr-4 text-zinc-400 text-xs">{ioc.lastSeen}</td>

                    {/* Attempts */}
                    <td className="py-3 text-right font-bold text-white text-xs">
                      {ioc.attempts.toLocaleString()}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Footer of Table */}
      <div className="mt-3 pt-3 border-t border-zinc-800/80 flex items-center justify-between text-xs text-zinc-400">
        <span>
          Showing top {filteredIocs.length} {getTabTypeName()}
        </span>
        <a
          href="#all-indicators"
          className="inline-flex items-center gap-1 text-sky-400 hover:text-sky-300 transition-colors font-medium text-xs"
        >
          <span>View all indicators</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
};
