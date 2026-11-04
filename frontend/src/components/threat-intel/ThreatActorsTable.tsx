"use client";

import React from "react";
import { TOP_THREAT_ACTORS } from "../../data/threatIntelData";

export const ThreatActorsTable: React.FC = () => {
  return (
    <div className="h-full flex-1 flex flex-col justify-between rounded-xl border border-zinc-800/80 bg-[#0e1320] p-5 shadow-sm">
      {/* Header */}
      <div>
        <div className="pb-3">
          <h2 className="text-base font-semibold text-white tracking-tight">Top Threat Actors</h2>
          <p className="mt-0.5 text-xs text-zinc-400">Based on observed activity and TTPs</p>
        </div>

        {/* Table */}
        <div className="mt-2 overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-zinc-800/80 text-[11px] font-semibold text-zinc-400">
                <th className="pb-2 font-medium">Actor / Group</th>
                <th className="pb-2 font-medium">Activity</th>
                <th className="pb-2 text-right font-medium">%</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60">
              {TOP_THREAT_ACTORS.map((actor) => (
                <tr key={actor.name} className="group hover:bg-zinc-800/30 transition-colors">
                  <td className="py-2.5 pr-2">
                    <span className="text-xs font-semibold text-zinc-200 group-hover:text-white transition-colors">
                      {actor.name}
                    </span>
                  </td>
                  <td className="py-2.5 pr-2">
                    <span className="text-xs text-zinc-400">{actor.activity}</span>
                  </td>
                  <td className="py-2.5 text-right font-mono text-xs font-semibold text-white">
                    {actor.percentage}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
