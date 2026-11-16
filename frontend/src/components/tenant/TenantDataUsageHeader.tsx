"use client";

import React, { useState, useRef, useEffect } from "react";
import { Calendar, ChevronDown, CheckCircle2, Check } from "lucide-react";

interface TenantDataUsageHeaderProps {
  timeRange: string;
  onTimeRangeChange: (range: string) => void;
}

export const TenantDataUsageHeader: React.FC<TenantDataUsageHeaderProps> = ({
  timeRange,
  onTimeRangeChange,
}) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const ranges = [
    { id: "24h", label: "Last 24 Hours" },
    { id: "7d", label: "Last 7 Days" },
    { id: "30d", label: "Last 30 Days" },
    { id: "90d", label: "Last 90 Days" },
  ];

  const currentLabel = ranges.find((r) => r.id === timeRange)?.label || "Last 30 Days";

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
    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-1">
      {/* Title & Description without box icon */}
      <div className="min-w-0 flex-1">
        <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
          <span>Data Usage & Requests</span>
        </h1>
        <p className="mt-1 text-xs sm:text-sm text-zinc-400">
          Manage your contributed honeypot data, view data consumption statistics, and handle data
          download requests.
        </p>
      </div>

      {/* Right Controls: Exactly single row with NO wrapping, identical to Gambar 2 */}
      <div className="flex items-center gap-3 shrink-0">
        {/* Tenant Identity Pill */}
        <div className="flex items-center gap-2 rounded-xl border border-zinc-700/80 bg-[#0e1320] px-3.5 py-2 shadow-sm shrink-0">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/10 text-sky-400 border border-sky-500/20">
            <span className="text-[11px] font-bold font-mono">CR</span>
          </div>
          <div className="flex flex-col text-left">
            <span className="text-[10px] text-zinc-400 uppercase font-mono tracking-wider leading-none mb-0.5">
              Tenant
            </span>
            <span className="text-xs font-semibold text-white whitespace-nowrap">
              CyberShield Research Lab
            </span>
          </div>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 ml-1.5 shrink-0">
            <CheckCircle2 className="h-2.5 w-2.5 text-emerald-400" />
            Active
          </span>
        </div>

        {/* Date Range Selector Pill */}
        <div className="relative shrink-0" ref={dropdownRef}>
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center gap-2 rounded-xl border border-zinc-700/80 bg-[#0e1320] px-3.5 py-2 shadow-sm text-xs font-medium text-white hover:border-zinc-600 transition-colors cursor-pointer select-none shrink-0"
          >
            <Calendar className="h-3.5 w-3.5 text-sky-400 shrink-0" />
            <div className="flex flex-col text-left">
              <span className="text-[10px] text-zinc-400 font-mono leading-none mb-0.5">
                Date Range
              </span>
              <span className="font-semibold text-white whitespace-nowrap">{currentLabel}</span>
            </div>
            <ChevronDown
              className={`h-3.5 w-3.5 text-zinc-400 transition-transform duration-200 ml-1 shrink-0 ${
                dropdownOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {dropdownOpen && (
            <div className="absolute right-0 mt-1.5 w-44 rounded-xl border border-zinc-800 bg-[#0e1320] p-1.5 shadow-2xl backdrop-blur-md z-50 animate-in fade-in zoom-in-95 duration-100">
              <div className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                Select Time Range
              </div>
              {ranges.map((option) => (
                <button
                  key={option.id}
                  onClick={() => {
                    onTimeRangeChange(option.id);
                    setDropdownOpen(false);
                  }}
                  className={`flex w-full items-center justify-between px-3 py-2 text-xs rounded-lg transition-colors cursor-pointer ${
                    timeRange === option.id
                      ? "bg-sky-500/10 text-sky-400 font-semibold"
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
