"use client";

import React from "react";
import { Shield } from "lucide-react";

export const AttackMapFooter: React.FC = () => {
  return (
    <div className="pt-4 pb-2 border-t border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500">
      <div className="flex items-center gap-2">
        <div className="flex h-5 w-5 items-center justify-center rounded bg-sky-500/10 border border-sky-500/20 text-sky-400">
          <Shield className="h-3 w-3" />
        </div>
        <span className="font-semibold text-zinc-300">Global Honeypot Network</span>
        <span className="text-zinc-600 hidden sm:inline">|</span>
        <span className="text-zinc-400 hidden sm:inline">
          Monitoring cyber threats across the world
        </span>
      </div>

      <div className="flex items-center gap-2 font-mono text-[11px] text-zinc-400">
        <span className="flex items-center gap-1.5 text-emerald-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          Live data
        </span>
        <span className="text-zinc-600">&bull;</span>
        <span className="text-zinc-500">Not affiliated with any government or organization</span>
      </div>
    </div>
  );
};
