"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { ATTACK_MAP_KPIS } from "../../data/attackMapData";

export const AttackMapKpis: React.FC = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {ATTACK_MAP_KPIS.map((kpi) => {
        return (
          <div
            key={kpi.id}
            className="rounded-xl border border-zinc-700/80 bg-[#0e1320] p-4.5 shadow-sm flex flex-col justify-between"
          >
            <span className="text-xs font-medium text-zinc-400 block tracking-wide">
              {kpi.label}
            </span>

            <div className="mt-2 flex items-baseline gap-2.5">
              <span className="font-mono text-2xl lg:text-3xl font-bold tracking-tight text-white">
                {kpi.value}
              </span>
              <span
                className={`inline-flex items-center text-xs font-mono font-semibold ${
                  kpi.id === "countries" ? "text-emerald-400" : "text-rose-400"
                }`}
              >
                <ArrowUpRight className="h-3.5 w-3.5 mr-0.5" />
                {kpi.deltaPercent}%
              </span>
            </div>

            <span className="mt-1 text-[11px] text-zinc-500 font-mono">{kpi.comparisonText}</span>
          </div>
        );
      })}
    </div>
  );
};
