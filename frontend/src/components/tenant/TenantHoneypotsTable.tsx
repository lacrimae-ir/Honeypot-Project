"use client";

import React from "react";
import { MoreHorizontal } from "lucide-react";
import { TENANT_CONTRIBUTED_HONEYPOTS } from "../../data/tenantData";

export const TenantHoneypotsTable: React.FC = () => {
  return (
    <div className="rounded-xl border border-zinc-700/80 bg-[#0e1320] p-4.5 shadow-sm flex flex-col justify-between h-full">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-zinc-800/80">
        <div>
          <h3 className="text-xs font-semibold text-white tracking-tight">
            Your Contributed Honeypots
          </h3>
          <p className="text-[11px] text-zinc-400 mt-0.5">
            Active sensor nodes deployed under your tenant account
          </p>
        </div>
        <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-full">
          5 / 5 Healthy
        </span>
      </div>

      {/* Table */}
      <div className="overflow-x-auto mt-2">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-zinc-800 text-[11px] text-zinc-400 font-mono">
              <th className="py-2.5 font-medium">Honeypot Name</th>
              <th className="py-2.5 font-medium">Service</th>
              <th className="py-2.5 font-medium">Type</th>
              <th className="py-2.5 font-medium">Location</th>
              <th className="py-2.5 font-medium">Status</th>
              <th className="py-2.5 font-medium">Data (30d)</th>
              <th className="py-2.5 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/60 font-mono">
            {TENANT_CONTRIBUTED_HONEYPOTS.map((hp) => (
              <tr key={hp.id} className="hover:bg-zinc-800/30 transition-colors">
                <td className="py-2.5 font-semibold text-white whitespace-nowrap">{hp.name}</td>
                <td className="py-2.5 whitespace-nowrap">
                  <span
                    className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold border"
                    style={{
                      backgroundColor: `${hp.serviceColor}15`,
                      color: hp.serviceColor,
                      borderColor: `${hp.serviceColor}35`,
                    }}
                  >
                    {hp.service}
                  </span>
                </td>
                <td className="py-2.5 text-zinc-400 font-sans text-xs whitespace-nowrap">
                  {hp.type}
                </td>
                <td className="py-2.5 text-zinc-300 font-sans text-xs whitespace-nowrap">
                  <span className="mr-1.5">{hp.flag}</span>
                  {hp.location}
                </td>
                <td className="py-2.5 whitespace-nowrap">
                  <span className="inline-flex items-center gap-1.5 text-emerald-400 text-[11px]">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Online
                  </span>
                </td>
                <td className="py-2.5 text-white font-semibold whitespace-nowrap">
                  {hp.data30Days}
                </td>
                <td className="py-2.5 text-right whitespace-nowrap">
                  <div className="inline-flex items-center gap-1.5">
                    <button
                      type="button"
                      className="px-2.5 py-1 rounded text-[11px] font-medium bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-zinc-700 transition-colors cursor-pointer"
                    >
                      View
                    </button>
                    <button
                      type="button"
                      className="p-1 rounded text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer"
                    >
                      <MoreHorizontal className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
