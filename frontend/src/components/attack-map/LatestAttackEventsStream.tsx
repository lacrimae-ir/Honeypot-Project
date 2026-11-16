"use client";

import React from "react";
import { ShieldAlert, ArrowRight } from "lucide-react";
import { LIVE_ATTACK_EVENTS } from "../../data/attackMapData";

export const LatestAttackEventsStream: React.FC = () => {
  return (
    <div className="h-full flex-1 flex flex-col justify-between rounded-xl border border-zinc-700/80 bg-[#0e1320] p-5 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-zinc-800/80">
        <div className="flex items-center gap-2">
          <ShieldAlert className="h-4.5 w-4.5 text-rose-400" />
          <h2 className="text-base font-semibold text-white tracking-tight">
            Latest Attack Events
          </h2>
        </div>
        <a
          href="#events"
          className="group inline-flex items-center gap-1 text-xs font-medium text-sky-400 hover:text-sky-300 transition-colors"
        >
          <span>View all</span>
          <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
        </a>
      </div>

      {/* Events Table Stream */}
      <div className="flex-1 overflow-x-auto my-1">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-zinc-800/70 text-[11px] font-semibold text-zinc-400">
              <th className="py-2.5 font-medium pl-1">Time (UTC)</th>
              <th className="py-2.5 font-medium">Source</th>
              <th className="py-2.5 font-medium">Target Service</th>
              <th className="py-2.5 font-medium pr-1 text-right sm:text-left">Country</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/60 font-mono text-[11px]">
            {LIVE_ATTACK_EVENTS.map((ev) => (
              <tr key={ev.id} className="group hover:bg-zinc-800/30 transition-colors">
                {/* Time with color dot */}
                <td className="py-2.5 pl-1 whitespace-nowrap">
                  <div className="flex items-center gap-1.5">
                    <span
                      className="h-1.5 w-1.5 rounded-full shrink-0"
                      style={{ backgroundColor: ev.dotColor }}
                    />
                    <span className="text-zinc-400 group-hover:text-zinc-300">{ev.time}</span>
                  </div>
                </td>

                {/* Source IP */}
                <td className="py-2.5 font-semibold text-zinc-200 group-hover:text-white whitespace-nowrap">
                  {ev.sourceIp}
                </td>

                {/* Target Service */}
                <td className="py-2.5 whitespace-nowrap">
                  <span className="rounded bg-zinc-800/80 px-1.5 py-0.5 font-mono text-[10px] text-zinc-300 border border-zinc-700/60">
                    {ev.targetService} {ev.port !== "-" ? `(${ev.port})` : ""}
                  </span>
                </td>

                {/* Country with flag */}
                <td className="py-2.5 pr-1 font-sans text-right sm:text-left whitespace-nowrap">
                  <span className="mr-1.5">{ev.flag}</span>
                  <span className="text-zinc-300">{ev.country}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
