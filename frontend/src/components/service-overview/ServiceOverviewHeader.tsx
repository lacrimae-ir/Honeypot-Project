"use client";

import React, { useState } from "react";
import { Calendar } from "lucide-react";

interface ServiceOverviewHeaderProps {
  timeRange: string;
  onTimeRangeChange: (range: string) => void;
}

export const ServiceOverviewHeader: React.FC<ServiceOverviewHeaderProps> = ({
  timeRange,
  onTimeRangeChange,
}) => {
  const [calendarOpen, setCalendarOpen] = useState(false);

  const ranges = [
    { id: "24h", label: "24h" },
    { id: "7d", label: "7d" },
    { id: "30d", label: "30d" },
    { id: "custom", label: "Custom" },
  ];

  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-1">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
          Service Overview
        </h1>
        <p className="mt-1 text-sm text-zinc-400">Attack activity across all honeypot services</p>
      </div>

      {/* Time Range Pills & Calendar Picker */}
      <div className="flex items-center gap-1.5 self-start sm:self-auto rounded-lg border border-zinc-800 bg-[#0e1320] p-1 shadow-sm">
        {ranges.map((r) => {
          const isActive = timeRange === r.id;
          return (
            <button
              key={r.id}
              onClick={() => onTimeRangeChange(r.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all cursor-pointer ${
                isActive
                  ? "bg-sky-600 text-white font-semibold shadow-sm"
                  : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50"
              }`}
            >
              {r.label}
            </button>
          );
        })}

        <button
          onClick={() => setCalendarOpen(!calendarOpen)}
          className={`p-1.5 rounded-md text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50 transition-colors cursor-pointer ${
            calendarOpen ? "text-sky-400 bg-zinc-800" : ""
          }`}
          title="Pick date range"
        >
          <Calendar className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};
