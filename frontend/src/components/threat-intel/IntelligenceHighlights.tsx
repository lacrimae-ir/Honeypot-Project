"use client";

import React, { useState } from "react";
import { TrendingUp, ShieldAlert, Cloud, Key, Download, Check } from "lucide-react";
import { INTEL_HIGHLIGHTS } from "../../data/threatIntelData";

export const IntelligenceHighlights: React.FC = () => {
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadDone, setDownloadDone] = useState(false);

  const handleDownload = () => {
    setIsDownloading(true);
    setTimeout(() => {
      // Create a markdown report file and trigger download
      const reportContent = `# Global Honeypot Network - Threat Intelligence Report
Generated: ${new Date().toUTCString()}
Classification: TLP:CLEAR / PUBLIC

## 1. Executive Summary
- Active Threat Actors: 247 (▲ 8%)
- Malicious IPs Trapped: 18,732 (▲ 12%)
- Malware Families Observed: 86 (▼ 18%)
- ATT&CK TTPs Documented: 142 (▲ 21%)

## 2. Key Highlights
1. Increased activity from Eastern Europe (▲ 45% vs previous 7 days)
2. New LockBit variant targeting Linux systems
3. Emerging C2 infrastructure leveraging Cloudflare
4. SSH Brute-force attacks on the increase

## 3. Top Observed MITRE Techniques
- T1110 (Brute Force): 8,241 attempts (25%)
- T1059 (Command Shell): 7,541 attempts (24%)
- T1204 (Malicious Execution): 4,471 attempts (15%)
- T1041 (Data Exfiltration): 3,444 attempts (10%)
- T1071 (C2 Communication): 2,488 attempts (9%)
`;
      const blob = new Blob([reportContent], { type: "text/markdown" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `threat-intelligence-report-${new Date().toISOString().slice(0, 10)}.md`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      setIsDownloading(false);
      setDownloadDone(true);
      setTimeout(() => setDownloadDone(false), 3000);
    }, 600);
  };

  const getIcon = (type: string) => {
    switch (type) {
      case "trend":
        return <TrendingUp className="h-4 w-4 text-rose-400" />;
      case "ransomware":
        return <ShieldAlert className="h-4 w-4 text-amber-400" />;
      case "c2":
        return <Cloud className="h-4 w-4 text-sky-400" />;
      case "bruteforce":
        return <Key className="h-4 w-4 text-emerald-400" />;
      default:
        return <ShieldAlert className="h-4 w-4 text-sky-400" />;
    }
  };

  const getBadgeBg = (type: string) => {
    switch (type) {
      case "trend":
        return "bg-rose-500/10 border-rose-500/20";
      case "ransomware":
        return "bg-amber-500/10 border-amber-500/20";
      case "c2":
        return "bg-sky-500/10 border-sky-500/20";
      case "bruteforce":
        return "bg-emerald-500/10 border-emerald-500/20";
      default:
        return "bg-zinc-800 border-zinc-700";
    }
  };

  return (
    <div className="h-full flex-1 flex flex-col justify-between rounded-xl border border-zinc-800/80 bg-[#0e1320] p-5 shadow-sm">
      {/* Header */}
      <div>
        <div className="pb-3">
          <h2 className="text-base font-semibold text-white tracking-tight">
            Intelligence Highlights
          </h2>
          <p className="mt-0.5 text-xs text-zinc-400">
            Curated strategic insights from analyst feeds
          </p>
        </div>

        {/* Highlights List */}
        <div className="mt-2 space-y-3">
          {INTEL_HIGHLIGHTS.map((item) => (
            <div
              key={item.id}
              className="flex items-start gap-3 p-2 rounded-lg hover:bg-zinc-800/30 transition-colors"
            >
              <div
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${getBadgeBg(item.type)}`}
              >
                {getIcon(item.type)}
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-xs font-semibold text-zinc-200">{item.title}</h3>
                <p
                  className={`mt-0.5 text-[11px] ${
                    item.type === "trend" ? "text-rose-400 font-medium" : "text-zinc-400"
                  }`}
                >
                  {item.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Download Button Action */}
      <div className="mt-4 pt-3 border-t border-zinc-800/70">
        <button
          onClick={handleDownload}
          disabled={isDownloading}
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-sky-500/30 bg-sky-950/30 px-3.5 py-2 text-xs font-medium text-sky-400 hover:bg-sky-900/40 hover:text-sky-300 transition-colors cursor-pointer shadow-sm disabled:opacity-50"
        >
          {downloadDone ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-400" />
              <span className="text-emerald-400">Report Downloaded</span>
            </>
          ) : isDownloading ? (
            <span>Preparing report...</span>
          ) : (
            <>
              <Download className="h-3.5 w-3.5" />
              <span>Download Intelligence Report</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
