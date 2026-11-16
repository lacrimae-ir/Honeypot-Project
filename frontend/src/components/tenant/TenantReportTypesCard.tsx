"use client";

import React, { useState } from "react";
import { FilePlus2, Download, Sliders, Calendar, ChevronRight, CheckCircle2 } from "lucide-react";
import { TENANT_REPORT_TYPE_ACTIONS } from "../../data/tenantReportsData";

export const TenantReportTypesCard: React.FC = () => {
  const [activeFeedback, setActiveFeedback] = useState<string | null>(null);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "FilePlus":
        return <FilePlus2 className="h-4 w-4 text-sky-400" />;
      case "Download":
        return <Download className="h-4 w-4 text-cyan-400" />;
      case "Sliders":
        return <Sliders className="h-4 w-4 text-purple-400" />;
      case "Calendar":
        return <Calendar className="h-4 w-4 text-amber-400" />;
      default:
        return <FilePlus2 className="h-4 w-4 text-sky-400" />;
    }
  };

  const getBgColor = (iconName: string) => {
    switch (iconName) {
      case "FilePlus":
        return "bg-sky-500/10 border-sky-500/20";
      case "Download":
        return "bg-cyan-500/10 border-cyan-500/20";
      case "Sliders":
        return "bg-purple-500/10 border-purple-500/20";
      case "Calendar":
        return "bg-amber-500/10 border-amber-500/20";
      default:
        return "bg-sky-500/10 border-sky-500/20";
    }
  };

  const handleAction = (title: string) => {
    setActiveFeedback(`Opened ${title}`);
    setTimeout(() => {
      setActiveFeedback(null);
    }, 2500);
  };

  return (
    <div className="flex flex-col justify-between rounded-xl border border-zinc-800/80 bg-[#0e1320] p-5 shadow-sm h-full">
      <div>
        {/* Header */}
        <div className="pb-3 flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold text-white tracking-tight">Report Types</h2>
            <p className="mt-0.5 text-xs text-zinc-400">Quick management & generation shortcuts</p>
          </div>
          {activeFeedback && (
            <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-medium animate-in fade-in">
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>{activeFeedback}</span>
            </div>
          )}
        </div>

        {/* Action Rows */}
        <div className="mt-2 space-y-2.5">
          {TENANT_REPORT_TYPE_ACTIONS.map((action) => (
            <button
              key={action.id}
              onClick={() => handleAction(action.title)}
              className="w-full flex items-center justify-between p-3 rounded-xl border border-zinc-800/70 bg-zinc-900/50 hover:bg-zinc-800/60 hover:border-zinc-700 transition-all cursor-pointer text-left group"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${getBgColor(
                    action.iconName
                  )} transition-transform group-hover:scale-105`}
                >
                  {getIcon(action.iconName)}
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-zinc-100 group-hover:text-white transition-colors">
                    {action.title}
                  </h4>
                  <p className="text-[11px] text-zinc-400 mt-0.5">{action.description}</p>
                </div>
              </div>

              <ChevronRight className="h-4 w-4 text-zinc-500 group-hover:text-sky-400 group-hover:translate-x-0.5 transition-all shrink-0" />
            </button>
          ))}
        </div>
      </div>

      {/* Footer Meta */}
      <div className="mt-4 pt-3 border-t border-zinc-800/70 flex items-center justify-between text-[11px] text-zinc-500 font-mono">
        <span>Custom Pipeline</span>
        <span className="text-zinc-400 font-medium">Ready</span>
      </div>
    </div>
  );
};
