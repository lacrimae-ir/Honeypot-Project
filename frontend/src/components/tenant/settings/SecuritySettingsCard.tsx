"use client";

import React, { useState } from "react";

export const SecuritySettingsCard: React.FC = () => {
  const [twoFactor, setTwoFactor] = useState(true);
  const [sessionTimeout, setSessionTimeout] = useState("8 hours");
  const [ipRestrictions, setIpRestrictions] = useState(false);
  const [auditLogging, setAuditLogging] = useState(true);

  return (
    <div className="flex flex-col justify-between rounded-xl border border-zinc-800/80 bg-[#0e1320] p-5 shadow-sm h-full">
      <div>
        {/* Header */}
        <div className="pb-3 border-b border-zinc-800/60">
          <h3 className="text-sm font-semibold text-white tracking-tight">Security Settings</h3>
          <p className="text-[11px] text-zinc-400 mt-0.5">
            Configure authentication and security preferences.
          </p>
        </div>

        {/* Security Options List */}
        <div className="mt-4 space-y-4 text-xs">
          {/* Two-Factor Authentication (2FA) */}
          <div className="flex items-start justify-between gap-3">
            <div>
              <h4 className="font-semibold text-white">Two-Factor Authentication (2FA)</h4>
              <p className="text-[11px] text-zinc-400 mt-0.5">Require 2FA for all tenant users.</p>
            </div>

            {/* Toggle Switch */}
            <button
              type="button"
              onClick={() => setTwoFactor(!twoFactor)}
              className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full transition-colors duration-200 ease-in-out mt-1 ${
                twoFactor ? "bg-sky-500" : "bg-zinc-700"
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-md transition duration-200 ease-in-out mt-0.5 ml-0.5 ${
                  twoFactor ? "translate-x-4" : "translate-x-0"
                }`}
              />
            </button>
          </div>

          {/* Session Timeout */}
          <div className="flex items-center justify-between gap-3 pt-3 border-t border-zinc-800/50">
            <div>
              <h4 className="font-semibold text-white">Session Timeout</h4>
              <p className="text-[11px] text-zinc-400 mt-0.5">
                Automatically log out inactive users.
              </p>
            </div>

            <select
              value={sessionTimeout}
              onChange={(e) => setSessionTimeout(e.target.value)}
              className="rounded-lg border border-zinc-700/80 bg-zinc-900 px-3 py-1.5 text-xs text-zinc-200 focus:outline-none focus:border-sky-500 cursor-pointer"
            >
              <option value="1 hour">1 hour</option>
              <option value="4 hours">4 hours</option>
              <option value="8 hours">8 hours</option>
              <option value="24 hours">24 hours</option>
            </select>
          </div>

          {/* IP Access Restrictions */}
          <div className="pt-3 border-t border-zinc-800/50">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h4 className="font-semibold text-white">IP Access Restrictions</h4>
                <p className="text-[11px] text-zinc-400 mt-0.5">
                  Allow access only from specific IP ranges.
                </p>
              </div>

              {/* Toggle Switch */}
              <button
                type="button"
                onClick={() => setIpRestrictions(!ipRestrictions)}
                className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full transition-colors duration-200 ease-in-out mt-1 ${
                  ipRestrictions ? "bg-sky-500" : "bg-zinc-700"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-md transition duration-200 ease-in-out mt-0.5 ml-0.5 ${
                    ipRestrictions ? "translate-x-4" : "translate-x-0"
                  }`}
                />
              </button>
            </div>

            {/* Manage IP Ranges button aligned to right */}
            <div className="flex justify-end mt-2.5">
              <button
                type="button"
                className="px-3 py-1.5 rounded-lg border border-zinc-700/80 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white text-[11px] font-medium transition-colors cursor-pointer"
              >
                Manage IP Ranges
              </button>
            </div>
          </div>

          {/* Audit Logging */}
          <div className="flex items-start justify-between gap-3 pt-3 border-t border-zinc-800/50">
            <div>
              <h4 className="font-semibold text-white">Audit Logging</h4>
              <p className="text-[11px] text-zinc-400 mt-0.5">
                Log tenant activities for security and compliance.
              </p>
            </div>

            {/* Toggle Switch */}
            <button
              type="button"
              onClick={() => setAuditLogging(!auditLogging)}
              className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full transition-colors duration-200 ease-in-out mt-1 ${
                auditLogging ? "bg-sky-500" : "bg-zinc-700"
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-md transition duration-200 ease-in-out mt-0.5 ml-0.5 ${
                  auditLogging ? "translate-x-4" : "translate-x-0"
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Footer Meta */}
      <div className="mt-4 pt-3 border-t border-zinc-800/60 flex items-center justify-between text-[11px] text-zinc-500 font-mono">
        <span>Compliance Level: SOC2 Type II</span>
        <span className="text-emerald-400 font-medium">Secured</span>
      </div>
    </div>
  );
};
