"use client";

import React, { useState, useRef, useEffect } from "react";
import { Clock, ChevronDown, Check, RefreshCw } from "lucide-react";

interface ThreatIntelHeaderProps {
  timeRange: string;
  onTimeRangeChange: (range: string) => void;
  lastUpdated?: string;
  onRefresh?: () => void;
  isRefreshing?: boolean;
}

export const ThreatIntelHeader: React.FC<ThreatIntelHeaderProps> = ({
  timeRange,
  onTimeRangeChange,
  lastUpdated = "Oct 30, 2024 · 05:12 UTC",
  onRefresh,
  isRefreshing = false,
}) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const timeRanges = [
    { id: "1h", label: "Last 1 Hour" },
    { id: "6h", label: "Last 6 Hours" },
    { id: "24h", label: "Last 24 Hours" },
    { id: "7d", label: "Last 7 Days" },
    { id: "30d", label: "Last 30 Days" },
    { id: "90d", label: "Last 90 Days" },
  ];

  const currentLabel = timeRanges.find((r) => r.id === timeRange)?.label || "Last 24 Hours";

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-1">
      {/* Title & Subtitle */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
          Threat Intelligence
        </h1>
        <p className="mt-1 text-sm text-zinc-400">
          Actionable insights from real attacker behavior
        </p>
      </div>

      {/* Right Controls: Stacked Last Updated, Refresh Button, & Range Picker */}
      <div className="flex flex-wrap items-center gap-3 sm:gap-4">
        {/* Stacked Timestamp */}
        <div className="flex flex-col text-left sm:text-right">
          <span className="text-[11px] font-medium uppercase tracking-wider text-zinc-500">
            LAST UPDATED
          </span>
          <span className="font-mono text-xs text-zinc-300">{lastUpdated}</span>
        </div>

        {/* Refresh Button */}
        {onRefresh && (
          <button
            onClick={onRefresh}
            title="Refresh Threat Intelligence"
            aria-label="Refresh Threat Intelligence"
            disabled={isRefreshing}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900/80 text-zinc-400 hover:text-white hover:border-zinc-700 transition-colors disabled:opacity-50 cursor-pointer shadow-sm"
          >
            <RefreshCw className={`h-4 w-4 ${isRefreshing ? "animate-spin text-sky-400" : ""}`} />
          </button>
        )}

        {/* Time Range Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center gap-2 rounded-lg border border-zinc-700/80 bg-zinc-900/90 px-3.5 py-2 text-xs font-medium text-zinc-200 shadow-sm transition-colors hover:border-zinc-600 hover:bg-zinc-800/80 cursor-pointer"
          >
            <Clock className="h-3.5 w-3.5 text-zinc-400" />
            <span>{currentLabel}</span>
            <ChevronDown
              className={`h-3.5 w-3.5 text-zinc-400 transition-transform duration-200 ${
                dropdownOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {dropdownOpen && (
            <div className="absolute right-0 mt-1.5 w-48 rounded-xl border border-zinc-800 bg-[#0e1320] p-1.5 shadow-2xl backdrop-blur-md z-50 animate-in fade-in zoom-in-95 duration-100">
              <div className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                Select Time Horizon
              </div>
              {timeRanges.map((option) => (
                <button
                  key={option.id}
                  onClick={() => {
                    onTimeRangeChange(option.id);
                    setDropdownOpen(false);
                  }}
                  className={`flex w-full items-center justify-between px-3 py-2 text-xs rounded-lg transition-colors cursor-pointer ${
                    timeRange === option.id
                      ? "bg-sky-500/10 text-sky-400 font-medium"
                      : "text-zinc-300 hover:bg-zinc-800/70"
                  }`}
                >
                  <span>{option.label}</span>
                  {timeRange === option.id && <Check className="h-3.5 w-3.5 text-sky-400" />}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
