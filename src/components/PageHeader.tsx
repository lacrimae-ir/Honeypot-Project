"use client";

import React, { useState, useRef, useEffect } from "react";
import { Clock, ChevronDown, Check, RefreshCw } from "lucide-react";

interface PageHeaderProps {
  timeRange: string;
  onTimeRangeChange: (range: string) => void;
  lastUpdated: string;
  onRefresh?: () => void;
  isRefreshing?: boolean;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  timeRange,
  onTimeRangeChange,
  lastUpdated,
  onRefresh,
  isRefreshing = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const ranges = [
    { id: "1h", label: "Last 1 Hour" },
    { id: "6h", label: "Last 6 Hours" },
    { id: "24h", label: "Last 24 Hours" },
    { id: "7d", label: "Last 7 Days" },
    { id: "30d", label: "Last 30 Days" },
  ];

  const currentLabel = ranges.find((r) => r.id === timeRange)?.label || "Last 24 Hours";

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between pb-6 pt-2 border-b border-zinc-800/60">
      {/* Title & Subtitle */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
          Network Overview
        </h1>
        <p className="mt-1 text-sm text-zinc-400">
          Real-time attack activity across the global honeypot network
        </p>
      </div>

      {/* Timestamp & Filter Controls */}
      <div className="flex flex-wrap items-center gap-3 sm:gap-4">
        {/* Timestamp */}
        <div className="flex flex-col text-left sm:text-right">
          <span className="text-[11px] font-medium uppercase tracking-wider text-zinc-500">
            Last updated
          </span>
          <span className="font-mono text-xs text-zinc-300">{lastUpdated}</span>
        </div>

        {/* Refresh Button */}
        {onRefresh && (
          <button
            onClick={onRefresh}
            title="Refresh Live Metrics"
            aria-label="Refresh Live Metrics"
            disabled={isRefreshing}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900/80 text-zinc-400 hover:text-white hover:border-zinc-700 transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`h-4 w-4 ${isRefreshing ? "animate-spin text-sky-400" : ""}`} />
          </button>
        )}

        {/* Time Range Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center gap-2 rounded-lg border border-zinc-700/80 bg-zinc-900/90 px-3.5 py-2 text-xs font-medium text-zinc-200 shadow-sm transition-colors hover:border-zinc-600 hover:bg-zinc-800/80 cursor-pointer"
          >
            <Clock className="h-3.5 w-3.5 text-zinc-400" />
            <span>{currentLabel}</span>
            <ChevronDown
              className={`h-3.5 w-3.5 text-zinc-400 transition-transform duration-200 ${
                isOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {isOpen && (
            <div className="absolute right-0 mt-1.5 w-48 rounded-xl border border-zinc-800 bg-[#0e1320] p-1.5 shadow-2xl backdrop-blur-md z-50 animate-in fade-in zoom-in-95 duration-100">
              <div className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                Select Time Horizon
              </div>
              {ranges.map((range) => {
                const isSelected = range.id === timeRange;
                return (
                  <button
                    key={range.id}
                    onClick={() => {
                      onTimeRangeChange(range.id);
                      setIsOpen(false);
                    }}
                    className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-xs transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-sky-500/10 text-sky-400 font-medium"
                        : "text-zinc-300 hover:bg-zinc-800/70 hover:text-white"
                    }`}
                  >
                    <span>{range.label}</span>
                    {isSelected && <Check className="h-3.5 w-3.5 text-sky-400" />}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
