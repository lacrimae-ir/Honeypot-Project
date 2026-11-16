"use client";

import React, { useState } from "react";
import { Building2, Save, CheckCircle2, Info } from "lucide-react";

export const GeneralInfoCard: React.FC = () => {
  const [tenantName, setTenantName] = useState("CyberShield Research Lab");
  const [description, setDescription] = useState(
    "Research and analysis of global cyber threats using honeypot data and intelligence."
  );
  const [orgType, setOrgType] = useState("Research Institution");
  const [timezone, setTimezone] = useState("(UTC+07:00) Jakarta");
  const [retention, setRetention] = useState("6 months (default)");
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="flex flex-col justify-between rounded-xl border border-zinc-800/80 bg-[#0e1320] p-5 shadow-sm h-full">
      <form onSubmit={handleSave} className="flex flex-col justify-between h-full space-y-4">
        <div>
          {/* Header */}
          <div className="flex items-center gap-2.5 pb-3 border-b border-zinc-800/60">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-500/10 text-sky-400 border border-sky-500/20">
              <Building2 className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white tracking-tight">
                General Information
              </h3>
              <p className="text-[11px] text-zinc-400 mt-0.5">
                Manage your tenant&apos;s basic information and preferences.
              </p>
            </div>
          </div>

          {/* Form Fields */}
          <div className="mt-4 space-y-3.5 text-xs">
            {/* Tenant Name */}
            <div>
              <label className="block text-zinc-300 font-medium mb-1">
                Tenant Name <span className="text-rose-400">*</span>
              </label>
              <input
                type="text"
                value={tenantName}
                onChange={(e) => setTenantName(e.target.value)}
                required
                className="w-full rounded-xl border border-zinc-700/80 bg-zinc-900/80 px-3.5 py-2 text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500/30"
              />
            </div>

            {/* Description */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-zinc-300 font-medium">Description</label>
                <span className="text-[10px] text-zinc-500 font-mono">
                  {description.length} / 500
                </span>
              </div>
              <textarea
                rows={3}
                value={description}
                maxLength={500}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full rounded-xl border border-zinc-700/80 bg-zinc-900/80 px-3.5 py-2 text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500/30 resize-none text-xs leading-relaxed"
              />
            </div>

            {/* Organization Type */}
            <div>
              <label className="block text-zinc-300 font-medium mb-1">Organization Type</label>
              <select
                value={orgType}
                onChange={(e) => setOrgType(e.target.value)}
                className="w-full rounded-xl border border-zinc-700/80 bg-zinc-900/80 px-3.5 py-2 text-zinc-200 focus:outline-none focus:border-sky-500"
              >
                <option value="Research Institution">Research Institution</option>
                <option value="Academic / University">Academic / University</option>
                <option value="Cybersecurity Enterprise">Cybersecurity Enterprise</option>
                <option value="Government / CERT">Government / CERT</option>
                <option value="MSSP / SOC Provider">MSSP / SOC Provider</option>
              </select>
            </div>

            {/* Timezone */}
            <div>
              <label className="block text-zinc-300 font-medium mb-1">Timezone</label>
              <select
                value={timezone}
                onChange={(e) => setTimezone(e.target.value)}
                className="w-full rounded-xl border border-zinc-700/80 bg-zinc-900/80 px-3.5 py-2 text-zinc-200 focus:outline-none focus:border-sky-500"
              >
                <option value="(UTC+07:00) Jakarta">(UTC+07:00) Jakarta, Bangkok, Hanoi</option>
                <option value="(UTC+08:00) Singapore">(UTC+08:00) Singapore, Kuala Lumpur</option>
                <option value="(UTC+00:00) UTC">(UTC+00:00) UTC Standard Time</option>
                <option value="(UTC-05:00) New York">(UTC-05:00) Eastern Time (US & Canada)</option>
              </select>
            </div>

            {/* Default Data Retention Period */}
            <div>
              <div className="flex items-center gap-1.5 mb-1">
                <label className="text-zinc-300 font-medium">Default Data Retention Period</label>
                <Info className="h-3 w-3 text-zinc-400" />
              </div>
              <select
                value={retention}
                onChange={(e) => setRetention(e.target.value)}
                className="w-full rounded-xl border border-zinc-700/80 bg-zinc-900/80 px-3.5 py-2 text-zinc-200 focus:outline-none focus:border-sky-500"
              >
                <option value="3 months">3 months</option>
                <option value="6 months (default)">6 months (default)</option>
                <option value="12 months">12 months (Extended Tier)</option>
                <option value="24 months">24 months (Archive)</option>
              </select>
              <p className="mt-1 text-[10.5px] text-zinc-500 font-mono">
                Data older than 6 months will be purged.
              </p>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-3 border-t border-zinc-800/60 flex items-center justify-between">
          <div>
            {saved && (
              <span className="flex items-center gap-1 text-xs text-emerald-400 font-medium animate-in fade-in">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Changes Saved!
              </span>
            )}
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-sky-500 hover:bg-sky-400 text-white shadow-md shadow-sky-500/20 transition-all cursor-pointer active:scale-95"
          >
            <Save className="h-3.5 w-3.5" />
            <span>Save Changes</span>
          </button>
        </div>
      </form>
    </div>
  );
};
