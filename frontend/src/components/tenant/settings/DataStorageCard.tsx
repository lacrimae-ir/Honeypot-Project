"use client";

import React, { useState } from "react";
import { Database, Cloud } from "lucide-react";

export const DataStorageCard: React.FC = () => {
  const [retentionPeriod, setRetentionPeriod] = useState("6 months (default)");
  const [storageLocation, setStorageLocation] = useState("Default (Cloud Storage)");

  return (
    <div className="flex flex-col justify-between rounded-xl border border-zinc-800/80 bg-[#0e1320] p-5 shadow-sm h-full">
      <div>
        {/* Header */}
        <div className="flex items-center gap-2.5 pb-3 border-b border-zinc-800/60">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-500/10 text-sky-400 border border-sky-500/20">
            <Database className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white tracking-tight">Data & Storage</h3>
            <p className="text-[11px] text-zinc-400 mt-0.5">
              Configure data retention and storage preferences.
            </p>
          </div>
        </div>

        {/* Content Fields */}
        <div className="mt-4 space-y-4 text-xs">
          {/* Retention Period */}
          <div>
            <label className="block text-zinc-300 font-medium mb-1">Retention Period</label>
            <select
              value={retentionPeriod}
              onChange={(e) => setRetentionPeriod(e.target.value)}
              className="w-full rounded-xl border border-zinc-700/80 bg-zinc-900/80 px-3.5 py-2 text-zinc-200 focus:outline-none focus:border-sky-500 cursor-pointer"
            >
              <option value="1 month">1 month</option>
              <option value="3 months">3 months</option>
              <option value="6 months (default)">6 months (default)</option>
              <option value="1 year">1 year</option>
              <option value="2 years">2 years</option>
              <option value="Permanent">Unlimited (Enterprise Plan)</option>
            </select>
            <p className="text-[11px] text-zinc-500 mt-1.5 flex items-center gap-1">
              Data older than 6 months will be purged.
            </p>
          </div>

          {/* Storage Location */}
          <div className="pt-3 border-t border-zinc-800/50">
            <label className="block text-zinc-300 font-medium mb-1">Storage Location</label>
            <select
              value={storageLocation}
              onChange={(e) => setStorageLocation(e.target.value)}
              className="w-full rounded-xl border border-zinc-700/80 bg-zinc-900/80 px-3.5 py-2 text-zinc-200 focus:outline-none focus:border-sky-500 cursor-pointer"
            >
              <option value="Default (Cloud Storage)">Default (Cloud Storage)</option>
              <option value="AWS S3 (US-East)">Dedicated AWS S3 (US-East)</option>
              <option value="Google Cloud Storage (Asia-SE1)">
                Google Cloud Storage (Asia-SE1)
              </option>
              <option value="On-Premises Hybrid Bridge">On-Premises Hybrid Bridge</option>
            </select>
            <p className="text-[11px] text-zinc-500 mt-1.5">
              Your data is securely stored in our cloud infrastructure.
            </p>
          </div>

          {/* Storage Usage Progress Bar */}
          <div className="pt-3 border-t border-zinc-800/50">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-zinc-300">Storage Usage</span>
              <span className="text-xs font-mono font-semibold text-zinc-200">
                2.4 GB <span className="text-zinc-500 font-normal">/ 10 GB</span>{" "}
                <span className="text-sky-400 font-medium">(24%)</span>
              </span>
            </div>

            {/* Progress Bar Track */}
            <div className="h-2.5 w-full rounded-full bg-zinc-800/90 overflow-hidden p-0.5 border border-zinc-700/50">
              <div
                className="h-full rounded-full bg-gradient-to-r from-sky-500 to-cyan-400 shadow-[0_0_10px_rgba(56,189,248,0.5)] transition-all duration-500"
                style={{ width: "24%" }}
              />
            </div>

            <div className="mt-2.5 flex items-center justify-between text-[11px] text-zinc-500">
              <span className="flex items-center gap-1 font-mono">
                <Cloud className="h-3 w-3 text-sky-400" /> 7.6 GB Available
              </span>
              <span className="font-mono">Quota resets in 14 days</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
