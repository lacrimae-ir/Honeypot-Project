"use client";

import React from "react";
import { Shield, Globe } from "lucide-react";

export const TenantFooterBanner: React.FC = () => {
  return (
    <footer className="w-full pt-4 pb-2 border-t border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-400 gap-3">
      {/* Brand & Mission Callout */}
      <div className="flex items-center gap-2">
        <Shield className="h-4 w-4 text-sky-400 shrink-0" />
        <span className="text-zinc-300 font-medium">Global Honeypot Network</span>
        <span className="text-zinc-600">·</span>
        <span className="text-zinc-400">
          Your honeypot data helps make the internet safer for everyone.
        </span>
      </div>

      {/* Node Status & Timezone */}
      <div className="flex items-center gap-4 text-[11px] font-mono text-zinc-500">
        <span className="inline-flex items-center gap-1.5">
          <Globe className="h-3.5 w-3.5 text-emerald-400" />
          <span className="text-emerald-400">5/5 Nodes Online</span>
        </span>
        <span>·</span>
        <span>All timestamps in UTC</span>
      </div>
    </footer>
  );
};
