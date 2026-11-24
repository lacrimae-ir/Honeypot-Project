"use client";

import React, { useState } from "react";
import {
  FileText,
  Download,
  MoreVertical,
  ChevronDown,
  ArrowRight,
  Check,
  FileCheck,
} from "lucide-react";
import { useTelemetry } from "@/context/TelemetryContext";
import { TenantReportRow } from "../../types/tenant";

export const TenantRecentReportsTable: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All Categories");
  const [categoryDropdownOpen, setCategoryDropdownOpen] = useState<boolean>(false);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [downloadedIds, setDownloadedIds] = useState<string[]>([]);
  const [menuOpenId, setMenuOpenId] = useState<string | null>(null);
  const { snapshot, recordDownload } = useTelemetry();

  const categories = [
    "All Categories",
    "Threat Intelligence",
    "Attack Trend",
    "Service Analysis",
    "Malware Analysis",
    "Vulnerability",
  ];

  const recentReports = (snapshot?.reports?.recentReports || []) as TenantReportRow[];

  const filteredReports =
    selectedCategory === "All Categories"
      ? recentReports
      : recentReports.filter((r) => r.category === selectedCategory);

  const handleDownload = async (report: TenantReportRow) => {
    setDownloadingId(report.id);
    await recordDownload();
    setTimeout(() => {
      // Trigger dynamic report download
      const content = `# ${report.title}
Generated: ${new Date().toUTCString()}
Category: ${report.category}
Format: ${report.format}
Total Session Attacks: ${snapshot?.hitCount ?? 0}
Unique Attackers: ${snapshot?.uniqueIpsCount ?? 0}
Data Volume: ${snapshot?.totalDataGb ?? 0} GB

## Summary
${report.description}

## Session Ingestion Telemetry
- Total Events Ingested: ${snapshot?.totalEvents ?? 0}
- Targeted Services: ${
        Object.keys(snapshot?.serviceHits ?? {})
          .filter((k) => (snapshot?.serviceHits?.[k] ?? 0) > 0)
          .join(", ") || "None"
      }
- Top Origin: ${snapshot?.threatIntel?.topThreatCountries?.[0]?.name || "N/A"}
`;
      const blob = new Blob([content], { type: "text/markdown" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${report.title.toLowerCase().replace(/[^a-z0-9]/g, "-")}.md`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      setDownloadingId(null);
      setDownloadedIds((prev) => [...prev, report.id]);
    }, 700);
  };

  const getCategoryBadge = (category: TenantReportRow["category"]) => {
    switch (category) {
      case "Threat Intelligence":
        return "bg-purple-500/15 text-purple-300 border-purple-500/30";
      case "Attack Trend":
        return "bg-blue-500/15 text-blue-300 border-blue-500/30";
      case "Service Analysis":
        return "bg-indigo-500/15 text-indigo-300 border-indigo-500/30";
      case "Malware Analysis":
        return "bg-amber-500/15 text-amber-300 border-amber-500/30";
      case "Vulnerability":
        return "bg-emerald-500/15 text-emerald-300 border-emerald-500/30";
      default:
        return "bg-zinc-800 text-zinc-300 border-zinc-700";
    }
  };

  const getFormatBadge = (format: TenantReportRow["format"]) => {
    switch (format) {
      case "PDF":
        return "bg-rose-500/15 text-rose-300 border-rose-500/30";
      case "CSV":
        return "bg-emerald-500/15 text-emerald-300 border-emerald-500/30";
      case "JSON":
        return "bg-cyan-500/15 text-cyan-300 border-cyan-500/30";
      default:
        return "bg-zinc-800 text-zinc-300 border-zinc-700";
    }
  };

  return (
    <div className="flex flex-col justify-between rounded-xl border border-zinc-800/80 bg-[#0e1320] p-5 shadow-sm h-full">
      <div>
        {/* Table Header Section */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pb-4 gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-500/10 text-sky-400">
              <FileText className="h-4.5 w-4.5" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-white tracking-tight">Recent Reports</h2>
              <p className="mt-0.5 text-xs text-zinc-400">
                Latest reports generated from your honeypot data.
              </p>
            </div>
          </div>

          {/* Header Controls: View All + Category Filter */}
          <div className="flex items-center gap-3">
            <button className="text-xs text-sky-400 hover:text-sky-300 flex items-center gap-1 font-medium transition-colors cursor-pointer">
              <span>View all reports</span>
              <ArrowRight className="h-3 w-3" />
            </button>

            {/* Category Filter Dropdown */}
            <div className="relative">
              <button
                onClick={() => setCategoryDropdownOpen(!categoryDropdownOpen)}
                className="flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/80 px-3 py-1.5 text-xs font-medium text-zinc-200 hover:border-zinc-700 transition-colors cursor-pointer"
              >
                <span>{selectedCategory}</span>
                <ChevronDown
                  className={`h-3 w-3 text-zinc-400 transition-transform ${
                    categoryDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {categoryDropdownOpen && (
                <div className="absolute right-0 mt-1.5 w-48 rounded-xl border border-zinc-800 bg-[#0e1320] p-1.5 shadow-2xl backdrop-blur-md z-50">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => {
                        setSelectedCategory(cat);
                        setCategoryDropdownOpen(false);
                      }}
                      className={`flex w-full items-center justify-between px-3 py-1.5 text-xs rounded-lg transition-colors cursor-pointer ${
                        selectedCategory === cat
                          ? "bg-sky-500/10 text-sky-400 font-medium"
                          : "text-zinc-300 hover:bg-zinc-800/70"
                      }`}
                    >
                      <span>{cat}</span>
                      {selectedCategory === cat && <Check className="h-3 w-3 text-sky-400" />}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Responsive Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-zinc-800 text-[11px] font-semibold text-zinc-500 uppercase tracking-wider">
                <th className="pb-3 pr-4">Report Title</th>
                <th className="pb-3 px-3">Category</th>
                <th className="pb-3 px-3">Generated</th>
                <th className="pb-3 px-3">Size</th>
                <th className="pb-3 px-3">Format</th>
                <th className="pb-3 pl-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/50">
              {filteredReports.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-zinc-500 font-mono text-xs">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/10 border border-sky-500/20 text-sky-400">
                        <FileText className="h-5 w-5 animate-pulse" />
                      </div>
                      <span className="text-zinc-300 font-medium mt-1">
                        Awaiting Telemetry Ingestion
                      </span>
                      <span className="text-zinc-500 max-w-sm text-[11px]">
                        No automated reports generated yet. Trigger Attack Simulator hits to
                        automatically compile intelligence and analytical digests.
                      </span>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredReports.map((report) => {
                  const isDownloading = downloadingId === report.id;
                  const isDownloaded = downloadedIds.includes(report.id);
                  const isMenuOpen = menuOpenId === report.id;

                  return (
                    <tr key={report.id} className="hover:bg-zinc-850/30 transition-colors group">
                      {/* Report Title & Description */}
                      <td className="py-2.5 pr-4 max-w-sm">
                        <div className="flex items-start gap-2.5">
                          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-zinc-800/80 text-sky-400 border border-zinc-700/60 mt-0.5">
                            <FileText className="h-3.5 w-3.5" />
                          </div>
                          <div className="min-w-0">
                            <div className="font-semibold text-white group-hover:text-sky-300 transition-colors truncate">
                              {report.title}
                            </div>
                            <div className="text-[11px] text-zinc-400 truncate mt-0.5">
                              {report.description}
                            </div>
                          </div>
                        </div>
                      </td>

                      {/* Category Pill */}
                      <td className="py-2.5 px-3 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium border ${getCategoryBadge(
                            report.category
                          )}`}
                        >
                          {report.category}
                        </span>
                      </td>

                      {/* Generated Timestamp */}
                      <td className="py-2.5 px-3 font-mono text-zinc-300 whitespace-nowrap">
                        {report.generated}
                      </td>

                      {/* Size */}
                      <td className="py-2.5 px-3 font-mono text-zinc-300 whitespace-nowrap">
                        {report.size}
                      </td>

                      {/* Format Pill */}
                      <td className="py-2.5 px-3 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-mono font-semibold border ${getFormatBadge(
                            report.format
                          )}`}
                        >
                          {report.format}
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="py-2.5 pl-3 text-right whitespace-nowrap">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => handleDownload(report)}
                            disabled={isDownloading}
                            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                              isDownloaded
                                ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30"
                                : "bg-sky-500/10 hover:bg-sky-500/20 text-sky-400 border border-sky-500/30"
                            }`}
                          >
                            {isDownloading ? (
                              <span className="animate-spin h-3.5 w-3.5 border-2 border-sky-400 border-t-transparent rounded-full" />
                            ) : isDownloaded ? (
                              <FileCheck className="h-3.5 w-3.5" />
                            ) : (
                              <Download className="h-3.5 w-3.5" />
                            )}
                            <span>{isDownloaded ? "Saved" : "Download"}</span>
                          </button>

                          <div className="relative">
                            <button
                              onClick={() => setMenuOpenId(isMenuOpen ? null : report.id)}
                              className="p-1 rounded-md text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
                            >
                              <MoreVertical className="h-4 w-4" />
                            </button>

                            {isMenuOpen && (
                              <div className="absolute right-0 mt-1 w-36 rounded-lg border border-zinc-800 bg-[#0e1320] p-1 shadow-xl z-50 text-left">
                                <button
                                  onClick={() => setMenuOpenId(null)}
                                  className="w-full text-left px-2.5 py-1.5 text-xs text-zinc-300 hover:bg-zinc-800 rounded-md"
                                >
                                  View Details
                                </button>
                                <button
                                  onClick={() => setMenuOpenId(null)}
                                  className="w-full text-left px-2.5 py-1.5 text-xs text-zinc-300 hover:bg-zinc-800 rounded-md"
                                >
                                  Share Link
                                </button>
                                <button
                                  onClick={() => setMenuOpenId(null)}
                                  className="w-full text-left px-2.5 py-1.5 text-xs text-rose-400 hover:bg-rose-950/30 rounded-md"
                                >
                                  Delete
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Footer Meta */}
      <div className="mt-4 pt-3 border-t border-zinc-800/70 flex items-center justify-between text-[11px] text-zinc-500 font-mono">
        <span>
          Showing {filteredReports.length} of {recentReports.length} Reports
        </span>
        <span className="text-zinc-400 font-medium">Export Formats: PDF, CSV, JSON</span>
      </div>
    </div>
  );
};
