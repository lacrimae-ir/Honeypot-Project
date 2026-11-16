"use client";

import React from "react";
import { CheckCircle2 } from "lucide-react";

interface TenantSettingsHeaderProps {
  activeSubTab: string;
  onSubTabChange: (tab: string) => void;
}

export const TenantSettingsHeader: React.FC<TenantSettingsHeaderProps> = ({
  activeSubTab,
  onSubTabChange,
}) => {
  const subTabs = [
    { id: "general", label: "General" },
    { id: "honeypots", label: "Honeypots" },
    { id: "users", label: "Users & Access" },
    { id: "notifications", label: "Notifications" },
    { id: "api", label: "API Access" },
    { id: "billing", label: "Billing & Plan" },
  ];

  return (
    <div className="space-y-4 pb-2">
      {/* Title & Metadata Top Row */}
      <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4">
        {/* Title & Description without box icon (as previously preferred) */}
        <div className="min-w-0 flex-1">
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
            Tenant Settings
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-zinc-400">
            Configure your tenant preferences, security settings, and system integrations.
          </p>
        </div>

        {/* Right Status Pill Strip matching reference image */}
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 shrink-0">
          <div className="flex items-center gap-4 rounded-xl border border-zinc-700/80 bg-[#0e1320] px-4 py-2 text-xs shadow-sm">
            {/* Tenant Identity */}
            <div className="flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-sky-500/10 text-sky-400 border border-sky-500/20">
                <span className="text-[10px] font-bold font-mono">CR</span>
              </div>
              <div className="flex flex-col text-left">
                <span className="text-[9px] text-zinc-500 uppercase font-mono tracking-wider leading-none">
                  Tenant
                </span>
                <span className="text-xs font-semibold text-white whitespace-nowrap mt-0.5">
                  CyberShield Research Lab
                </span>
              </div>
            </div>

            <div className="h-4 w-[1px] bg-zinc-800" />

            {/* Plan */}
            <div className="flex flex-col text-left">
              <span className="text-[9px] text-zinc-500 uppercase font-mono tracking-wider leading-none">
                Plan
              </span>
              <span className="text-xs font-semibold text-zinc-200 mt-0.5">Research</span>
            </div>

            <div className="h-4 w-[1px] bg-zinc-800" />

            {/* Data Retention */}
            <div className="flex flex-col text-left">
              <span className="text-[9px] text-zinc-500 uppercase font-mono tracking-wider leading-none">
                Data Retention
              </span>
              <span className="text-xs font-semibold text-zinc-200 mt-0.5">6 months (default)</span>
            </div>

            <div className="h-4 w-[1px] bg-zinc-800" />

            {/* Status */}
            <div className="flex items-center gap-1.5 pl-1">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <CheckCircle2 className="h-2.5 w-2.5 text-emerald-400" />
                Active
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Horizontal Sub-Navigation Tabs */}
      <div className="flex items-center space-x-1 sm:space-x-2 border-b border-zinc-800/80 overflow-x-auto no-scrollbar pt-2">
        {subTabs.map((tab) => {
          const isActive = activeSubTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onSubTabChange(tab.id)}
              className={`relative px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                isActive ? "text-white font-semibold" : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              {tab.label}
              {isActive && (
                <span className="absolute inset-x-2 -bottom-[1px] h-[2px] bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.8)]" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
