"use client";

import React, { useState } from "react";
import { Link2, Shield, Webhook, Key, AlertTriangle } from "lucide-react";

export const IntegrationsCard: React.FC = () => {
  const [siemConfigured, setSiemConfigured] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  return (
    <div className="flex flex-col justify-between rounded-xl border border-zinc-800/80 bg-[#0e1320] p-5 shadow-sm h-full">
      <div>
        {/* Header */}
        <div className="flex items-center gap-2.5 pb-3 border-b border-zinc-800/60">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-500/10 text-sky-400 border border-sky-500/20">
            <Link2 className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white tracking-tight">Integrations</h3>
            <p className="text-[11px] text-zinc-400 mt-0.5">
              Connect with external tools and services.
            </p>
          </div>
        </div>

        {/* Integrations List */}
        <div className="mt-4 space-y-3.5 text-xs">
          {/* SIEM Integration */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-start gap-2.5">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-zinc-900 border border-zinc-800 text-sky-400 mt-0.5">
                <Shield className="h-3.5 w-3.5" />
              </div>
              <div>
                <h4 className="font-semibold text-white">SIEM Integration</h4>
                <p className="text-[11px] text-zinc-400 mt-0.5">Send alerts to your SIEM system.</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-zinc-400">
                <span className="h-1.5 w-1.5 rounded-full bg-zinc-500" />
                {siemConfigured ? "Configured" : "Not configured"}
              </span>
              <button
                type="button"
                onClick={() => setSiemConfigured(!siemConfigured)}
                className="px-2.5 py-1 text-xs font-medium rounded-lg border border-zinc-700/80 bg-zinc-800/60 hover:bg-zinc-700/80 text-zinc-300 hover:text-white transition-colors cursor-pointer"
              >
                {siemConfigured ? "Manage" : "Configure"}
              </button>
            </div>
          </div>

          {/* Webhook */}
          <div className="flex items-center justify-between gap-3 pt-3 border-t border-zinc-800/50">
            <div className="flex items-start gap-2.5">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-zinc-900 border border-zinc-800 text-sky-400 mt-0.5">
                <Webhook className="h-3.5 w-3.5" />
              </div>
              <div>
                <h4 className="font-semibold text-white">Webhook</h4>
                <p className="text-[11px] text-zinc-400 mt-0.5">
                  Receive real time event notifications.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Configured
              </span>
              <button
                type="button"
                className="px-2.5 py-1 text-xs font-medium rounded-lg border border-zinc-700/80 bg-zinc-800/60 hover:bg-zinc-700/80 text-zinc-300 hover:text-white transition-colors cursor-pointer"
              >
                Manage
              </button>
            </div>
          </div>

          {/* API Access */}
          <div className="flex items-center justify-between gap-3 pt-3 border-t border-zinc-800/50">
            <div className="flex items-start gap-2.5">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-zinc-900 border border-zinc-800 text-sky-400 mt-0.5">
                <Key className="h-3.5 w-3.5" />
              </div>
              <div>
                <h4 className="font-semibold text-white">API Access</h4>
                <p className="text-[11px] text-zinc-400 mt-0.5">
                  Programmatic access to tenant data.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Enabled
              </span>
              <button
                type="button"
                className="px-2.5 py-1 text-xs font-medium rounded-lg border border-zinc-700/80 bg-zinc-800/60 hover:bg-zinc-700/80 text-zinc-300 hover:text-white transition-colors cursor-pointer"
              >
                Manage
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="mt-5 rounded-xl border border-rose-500/30 bg-rose-500/[0.04] p-3.5 space-y-2.5">
        <div className="flex items-start gap-2.5">
          <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-rose-500/10 text-rose-400 border border-rose-500/20">
            <AlertTriangle className="h-3.5 w-3.5" />
          </div>
          <div>
            <h4 className="text-xs font-semibold text-rose-400">Danger Zone</h4>
            <p className="text-[11px] text-zinc-400 mt-0.5">
              Irreversible actions for your tenant.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pt-2 border-t border-rose-500/20">
          <button
            type="button"
            onClick={() => setShowDeleteConfirm(!showDeleteConfirm)}
            className="inline-flex items-center justify-center px-3 py-1.5 text-xs font-medium rounded-lg border border-rose-500/50 text-rose-400 hover:bg-rose-500/10 transition-colors shrink-0 cursor-pointer"
          >
            {showDeleteConfirm ? "Click to Confirm" : "Delete Tenant"}
          </button>
          <span className="text-[10px] text-zinc-400 leading-tight">
            This will permanently delete all tenant data and settings.
          </span>
        </div>
      </div>
    </div>
  );
};
