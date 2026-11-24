"use client";

import React, { useState } from "react";
import { TrendingUp, ShieldAlert, Cloud, Key, Download, Check } from "lucide-react";
import { useTelemetry } from "@/context/TelemetryContext";

export const IntelligenceHighlights: React.FC = () => {
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadDone, setDownloadDone] = useState(false);
  const { snapshot, hitCount } = useTelemetry();

  const topCountry = snapshot?.threatIntel?.topThreatCountries?.[0];
  const topMalware = snapshot?.threatIntel?.malwareFamilies?.[0];
  const c2Ttp = snapshot?.threatIntel?.ttps?.find((t) => t.code === "T1071");
  const bfTtp = snapshot?.threatIntel?.ttps?.find((t) => t.code === "T1110");

  const highlights = [
    {
      id: "hl-1",
      type: "trend",
      title:
        hitCount > 0 && topCountry && topCountry.attacks > 0
          ? `Elevated origin activity from ${topCountry.name}`
          : "Global origin surveillance active",
      subtitle:
        hitCount > 0 && topCountry && topCountry.attacks > 0
          ? `${topCountry.attacks} attacks intercepted (${topCountry.percentage}%)`
          : "0 anomalous origin bursts detected",
    },
    {
      id: "hl-2",
      type: "ransomware",
      title:
        hitCount > 0 && topMalware && topMalware.count > 0
          ? `Active signature: ${topMalware.name} payload`
          : "Honeypot payload containment intact",
      subtitle:
        hitCount > 0 && topMalware && topMalware.count > 0
          ? `${topMalware.count} intercepted across sensors (${topMalware.percentage}%)`
          : "Zero active malware outbreaks",
    },
    {
      id: "hl-3",
      type: "c2",
      title:
        hitCount > 0 && c2Ttp && c2Ttp.count > 0
          ? `C2 communication attempts detected`
          : "Egress telemetry monitoring active",
      subtitle:
        hitCount > 0 && c2Ttp && c2Ttp.count > 0
          ? `${c2Ttp.count} beacons logged via T1071`
          : "No outbound C2 infrastructure detected",
    },
    {
      id: "hl-4",
      type: "bruteforce",
      title:
        hitCount > 0 && bfTtp && bfTtp.count > 0
          ? `Credential spray burst intercepted`
          : "Credential attack surface baseline",
      subtitle:
        hitCount > 0 && bfTtp && bfTtp.count > 0
          ? `${bfTtp.count} brute force probes logged via T1110`
          : "0 credential stuffing probes",
    },
  ];

  const handleDownload = () => {
    setIsDownloading(true);
    setTimeout(() => {
      const activeActors = snapshot?.threatIntel?.activeActorsCount ?? 0;
      const maliciousIps = snapshot?.uniqueIpsCount ?? 0;
      const malwareFamilies = snapshot?.threatIntel?.malwareFamiliesCount ?? 0;
      const ttpsObserved = snapshot?.threatIntel?.ttpsObservedCount ?? 0;

      // Create dynamic markdown report file
      const reportContent = `# Global Honeypot Network - Threat Intelligence Report
Generated: ${new Date().toUTCString()}
Classification: TLP:CLEAR / PUBLIC
Session Attacks Ingested: ${hitCount}

## 1. Executive Summary
- Active Threat Actors: ${activeActors}
- Malicious IPs Trapped: ${maliciousIps}
- Malware Families Observed: ${malwareFamilies}
- ATT&CK TTPs Documented: ${ttpsObserved}

## 2. Key Highlights
1. ${highlights[0].title} (${highlights[0].subtitle})
2. ${highlights[1].title} (${highlights[1].subtitle})
3. ${highlights[2].title} (${highlights[2].subtitle})
4. ${highlights[3].title} (${highlights[3].subtitle})

## 3. Observed MITRE Techniques
${(snapshot?.threatIntel?.ttps || [])
  .map((t) => `- ${t.code} (${t.name}): ${t.count} attempts (${t.percentage}%)`)
  .join("\n")}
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
          {highlights.map((item) => (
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
