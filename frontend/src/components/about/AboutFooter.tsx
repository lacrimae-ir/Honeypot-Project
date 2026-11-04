"use client";

import React from "react";
import { Terminal, Globe } from "lucide-react";

export const AboutFooter: React.FC = () => {
  return (
    <div className="pt-6 pb-4 space-y-4">
      {/* Top Footer Tier */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-zinc-500 border-t border-zinc-800/80 pt-6">
        <div>
          <span className="font-medium text-zinc-400">&copy; Global Honeypot Network</span>
          <p className="mt-0.5 text-[11px] text-zinc-500">
            Real attacks. Real data. A safer internet.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-400">
          <a href="#privacy" className="hover:text-zinc-200 transition-colors">
            Privacy Policy
          </a>
          <span>&middot;</span>
          <a href="#terms" className="hover:text-zinc-200 transition-colors">
            Terms of Service
          </a>
          <span>&middot;</span>
          <a href="mailto:info@honeypot.org" className="hover:text-zinc-200 transition-colors">
            Contact
          </a>

          <div className="flex items-center gap-2 border-l border-zinc-800 pl-3 text-zinc-500">
            <span
              title="Terminal View"
              className="p-1 hover:text-zinc-300 transition-colors cursor-pointer"
            >
              <Terminal className="h-3.5 w-3.5" />
            </span>
            <span
              title="Global Language"
              className="p-1 hover:text-zinc-300 transition-colors cursor-pointer"
            >
              <Globe className="h-3.5 w-3.5" />
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Sub-footer Strip */}
      <div className="pt-3 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-zinc-500 border-t border-zinc-800/60 font-mono">
        <span>Global Honeypot Network / About</span>
        <span>All timestamps in UTC</span>
      </div>
    </div>
  );
};
