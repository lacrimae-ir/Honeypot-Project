"use client";

import React, { useState } from "react";
import { ChevronRight, CheckCircle2 } from "lucide-react";
import { TENANT_REPORT_TYPE_ACTIONS } from "../../data/tenantReportsData";

export const TenantReportTypesCard: React.FC = () => {
  const [activeFeedback, setActiveFeedback] = useState<string | null>(null);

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
              <div>
                <h4 className="text-xs font-semibold text-zinc-100 group-hover:text-white transition-colors">
                  {action.title}
                </h4>
                <p className="text-[11px] text-zinc-400 mt-0.5">{action.description}</p>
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
