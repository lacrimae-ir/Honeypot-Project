"use client";

import React, { useState } from "react";

export const NotificationSettingsCard: React.FC = () => {
  const [securityAlerts, setSecurityAlerts] = useState(true);
  const [dataReports, setDataReports] = useState(true);
  const [systemUpdates, setSystemUpdates] = useState(true);
  const [weeklySummary, setWeeklySummary] = useState(false);
  const [email, setEmail] = useState("research@cybershield.org");

  return (
    <div className="flex flex-col justify-between rounded-xl border border-zinc-800/80 bg-[#0e1320] p-5 shadow-sm h-full">
      <div>
        {/* Header */}
        <div className="pb-3 border-b border-zinc-800/60">
          <h3 className="text-sm font-semibold text-white tracking-tight">Notification Settings</h3>
          <p className="text-[11px] text-zinc-400 mt-0.5">
            Manage how you receive alerts and updates.
          </p>
        </div>

        {/* Toggles List */}
        <div className="mt-4 space-y-3.5 text-xs">
          {/* Security Alerts */}
          <div className="flex items-start justify-between gap-3">
            <div>
              <h4 className="font-semibold text-white">Security Alerts</h4>
              <p className="text-[11px] text-zinc-400 mt-0.5">
                Critical and high severity threats.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSecurityAlerts(!securityAlerts)}
              className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full transition-colors duration-200 ease-in-out mt-1 ${
                securityAlerts ? "bg-sky-500" : "bg-zinc-700"
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-md transition duration-200 ease-in-out mt-0.5 ml-0.5 ${
                  securityAlerts ? "translate-x-4" : "translate-x-0"
                }`}
              />
            </button>
          </div>

          {/* Data Reports */}
          <div className="flex items-start justify-between gap-3 pt-3 border-t border-zinc-800/50">
            <div>
              <h4 className="font-semibold text-white">Data Reports</h4>
              <p className="text-[11px] text-zinc-400 mt-0.5">New reports and data summaries.</p>
            </div>
            <button
              type="button"
              onClick={() => setDataReports(!dataReports)}
              className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full transition-colors duration-200 ease-in-out mt-1 ${
                dataReports ? "bg-sky-500" : "bg-zinc-700"
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-md transition duration-200 ease-in-out mt-0.5 ml-0.5 ${
                  dataReports ? "translate-x-4" : "translate-x-0"
                }`}
              />
            </button>
          </div>

          {/* System Updates */}
          <div className="flex items-start justify-between gap-3 pt-3 border-t border-zinc-800/50">
            <div>
              <h4 className="font-semibold text-white">System Updates</h4>
              <p className="text-[11px] text-zinc-400 mt-0.5">
                Platform maintenance and feature updates.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSystemUpdates(!systemUpdates)}
              className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full transition-colors duration-200 ease-in-out mt-1 ${
                systemUpdates ? "bg-sky-500" : "bg-zinc-700"
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-md transition duration-200 ease-in-out mt-0.5 ml-0.5 ${
                  systemUpdates ? "translate-x-4" : "translate-x-0"
                }`}
              />
            </button>
          </div>

          {/* Weekly Summary */}
          <div className="flex items-start justify-between gap-3 pt-3 border-t border-zinc-800/50">
            <div>
              <h4 className="font-semibold text-white">Weekly Summary</h4>
              <p className="text-[11px] text-zinc-400 mt-0.5">
                Summary of key statistics and trends.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setWeeklySummary(!weeklySummary)}
              className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full transition-colors duration-200 ease-in-out mt-1 ${
                weeklySummary ? "bg-sky-500" : "bg-zinc-700"
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-md transition duration-200 ease-in-out mt-0.5 ml-0.5 ${
                  weeklySummary ? "translate-x-4" : "translate-x-0"
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Notification Email Field */}
      <div className="mt-5 pt-3.5 border-t border-zinc-800/60">
        <label className="block text-xs text-zinc-300 font-medium mb-1.5">Notification Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-xl border border-zinc-700/80 bg-zinc-900/80 px-3.5 py-2 text-zinc-200 placeholder-zinc-500 text-xs font-mono focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500/30"
        />
        <p className="text-[10px] text-zinc-500 mt-1.5">
          You can manage additional email addresses in Users & Access.
        </p>
      </div>
    </div>
  );
};
