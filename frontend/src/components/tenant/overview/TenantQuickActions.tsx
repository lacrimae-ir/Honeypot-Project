"use client";

import React, { useState } from "react";
import {
  FileText,
  Database,
  Sliders,
  Download,
  Key,
  ShieldCheck,
  Check,
  ExternalLink,
} from "lucide-react";

interface TenantQuickActionsProps {
  onNavigateTab: (tabId: string) => void;
}

export const TenantQuickActions: React.FC<TenantQuickActionsProps> = ({ onNavigateTab }) => {
  const [downloading, setDownloading] = useState(false);

  const handleDownloadReport = () => {
    setDownloading(true);
    setTimeout(() => setDownloading(false), 2200);
  };

  return (
    <div className="rounded-xl border border-zinc-800/80 bg-[#0e1320] p-5 shadow-sm flex flex-col justify-between h-full space-y-4">
      {/* Header */}
      <div className="pb-3 border-b border-zinc-800/60">
        <h3 className="text-sm font-semibold text-white tracking-tight">
          Quick Actions & Operations
        </h3>
        <p className="text-[11px] text-zinc-400 mt-0.5">
          Fast shortcuts to manage data, download intel, and adjust configuration
        </p>
      </div>

      {/* Action Buttons Grid */}
      <div className="space-y-2.5">
        {/* Action 1: Explore Honeypot Data */}
        <button
          type="button"
          onClick={() => onNavigateTab("honeypot-data")}
          className="w-full flex items-center justify-between p-3 rounded-xl border border-zinc-800 bg-zinc-900/60 hover:bg-zinc-900 hover:border-sky-500/50 transition-all text-left cursor-pointer group"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-500/10 text-sky-400 border border-sky-500/20 group-hover:bg-sky-500/20">
              <Database className="h-4 w-4" />
            </div>
            <div>
              <div className="text-xs font-semibold text-white group-hover:text-sky-300">
                Explore Honeypot Telemetry
              </div>
              <div className="text-[10px] text-zinc-400">
                Inspect 1.82 TB of captured protocol payloads
              </div>
            </div>
          </div>
          <ExternalLink className="h-3.5 w-3.5 text-zinc-500 group-hover:text-sky-400 transition-colors" />
        </button>

        {/* Action 2: Download Featured Report */}
        <button
          type="button"
          onClick={handleDownloadReport}
          className="w-full flex items-center justify-between p-3 rounded-xl border border-zinc-800 bg-zinc-900/60 hover:bg-zinc-900 hover:border-sky-500/50 transition-all text-left cursor-pointer group"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-500/10 text-purple-400 border border-purple-500/20 group-hover:bg-purple-500/20">
              <FileText className="h-4 w-4" />
            </div>
            <div>
              <div className="text-xs font-semibold text-white group-hover:text-purple-300">
                Download Q3 Threat Report (PDF)
              </div>
              <div className="text-[10px] text-zinc-400">
                1.2 GB comprehensive global intelligence dossier
              </div>
            </div>
          </div>
          {downloading ? (
            <span className="flex items-center gap-1 text-[11px] font-mono text-emerald-400">
              <Check className="h-3.5 w-3.5" /> Downloading
            </span>
          ) : (
            <Download className="h-3.5 w-3.5 text-zinc-500 group-hover:text-purple-400 transition-colors" />
          )}
        </button>

        {/* Action 3: Review Data Quota & Requests */}
        <button
          type="button"
          onClick={() => onNavigateTab("data-usage")}
          className="w-full flex items-center justify-between p-3 rounded-xl border border-zinc-800 bg-zinc-900/60 hover:bg-zinc-900 hover:border-sky-500/50 transition-all text-left cursor-pointer group"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 group-hover:bg-emerald-500/20">
              <ShieldCheck className="h-4 w-4" />
            </div>
            <div>
              <div className="text-xs font-semibold text-white group-hover:text-emerald-300">
                Manage Data Usage & Requests
              </div>
              <div className="text-[10px] text-zinc-400">
                Submit PCAP extraction or check download quota
              </div>
            </div>
          </div>
          <ExternalLink className="h-3.5 w-3.5 text-zinc-500 group-hover:text-emerald-400 transition-colors" />
        </button>

        {/* Action 4: Settings & Security */}
        <button
          type="button"
          onClick={() => onNavigateTab("settings")}
          className="w-full flex items-center justify-between p-3 rounded-xl border border-zinc-800 bg-zinc-900/60 hover:bg-zinc-900 hover:border-sky-500/50 transition-all text-left cursor-pointer group"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 group-hover:bg-cyan-500/20">
              <Sliders className="h-4 w-4" />
            </div>
            <div>
              <div className="text-xs font-semibold text-white group-hover:text-cyan-300">
                Tenant Settings & API Access
              </div>
              <div className="text-[10px] text-zinc-400">
                Configure 2FA, session timeout, and alert webhooks
              </div>
            </div>
          </div>
          <ExternalLink className="h-3.5 w-3.5 text-zinc-500 group-hover:text-cyan-400 transition-colors" />
        </button>
      </div>

      {/* API Key Health Badge */}
      <div className="p-3 rounded-xl border border-zinc-800 bg-zinc-900/40 flex items-center justify-between text-xs">
        <div className="flex items-center gap-2">
          <Key className="h-3.5 w-3.5 text-zinc-400" />
          <span className="text-zinc-300 font-mono text-[11px]">API Key: cs_live_9a4f***</span>
        </div>
        <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
          Active
        </span>
      </div>
    </div>
  );
};
