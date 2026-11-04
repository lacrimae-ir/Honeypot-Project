"use client";

import React, { useState, useRef, useEffect } from "react";
import { Calendar, ChevronDown, Check } from "lucide-react";

interface ThreatIntelHeaderProps {
  timeRange: string;
  onTimeRangeChange: (range: string) => void;
  lastUpdated?: string;
}

export const ThreatIntelHeader: React.FC<ThreatIntelHeaderProps> = ({
  timeRange,
  onTimeRangeChange,
  lastUpdated = "Oct 30, 2024 · 05:12 UTC",
}) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const timeRanges = [
    { id: "24h", label: "Last 24 Hours" },
    { id: "7d", label: "Last 7 Days" },
    { id: "30d", label: "Last 30 Days" },
    { id: "90d", label: "Last 90 Days" },
  ];

  const currentLabel = timeRanges.find((r) => r.id === timeRange)?.label || "Last 7 Days";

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

      {/* Right Controls: Last Updated & Range Picker */}
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-xs text-zinc-400 font-mono">
          Last updated: <span className="text-zinc-300">{lastUpdated}</span>
        </span>

        {/* Time Range Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-[#0e1320] px-3.5 py-2 text-xs font-medium text-zinc-200 hover:border-zinc-700 hover:bg-zinc-800/60 transition-colors shadow-sm cursor-pointer"
          >
            <Calendar className="h-3.5 w-3.5 text-zinc-400" />
            <span>{currentLabel}</span>
            <ChevronDown
              className={`h-3.5 w-3.5 text-zinc-400 transition-transform ${
                dropdownOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {dropdownOpen && (
            <div className="absolute right-0 mt-1.5 w-44 rounded-xl border border-zinc-800 bg-[#0e1320] p-1 shadow-2xl backdrop-blur-md z-50">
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
                  {timeRange === option.id && <Check className="h-3 w-3" />}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
