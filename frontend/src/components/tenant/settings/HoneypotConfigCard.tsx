"use client";

import React, { useState } from "react";
import { Check } from "lucide-react";

interface HoneypotServiceItem {
  id: string;
  name: string;
  ports: string;
  count: number;
  status: "Active" | "Inactive";
}

const HONEYPOT_SERVICES: HoneypotServiceItem[] = [
  { id: "ssh", name: "SSH", ports: "Port 22", count: 1, status: "Active" },
  { id: "http", name: "HTTP/HTTPS", ports: "Ports 80/443", count: 2, status: "Active" },
  { id: "rdp", name: "RDP", ports: "Port 3389", count: 1, status: "Active" },
  { id: "telnet", name: "Telnet", ports: "Port 23", count: 1, status: "Active" },
  { id: "ftp", name: "FTP", ports: "Port 21", count: 1, status: "Active" },
  { id: "mysql", name: "MySQL", ports: "Port 3306", count: 1, status: "Active" },
];

export const HoneypotConfigCard: React.FC = () => {
  const [configuringId, setConfiguringId] = useState<string | null>(null);

  const handleConfigure = (id: string) => {
    setConfiguringId(id);
    setTimeout(() => setConfiguringId(null), 1800);
  };

  return (
    <div className="flex flex-col justify-between rounded-xl border border-zinc-800/80 bg-[#0e1320] p-5 shadow-sm h-full">
      <div>
        {/* Header */}
        <div className="pb-3 border-b border-zinc-800/60">
          <h3 className="text-sm font-semibold text-white tracking-tight">
            Honeypot Configuration
          </h3>
          <p className="text-[11px] text-zinc-400 mt-0.5">
            Manage your honeypot services and deployment settings.
          </p>
        </div>

        {/* Services List */}
        <div className="mt-3.5 space-y-2">
          {HONEYPOT_SERVICES.map((service) => {
            const isSaved = configuringId === service.id;

            return (
              <div
                key={service.id}
                className="flex items-center justify-between p-2.5 rounded-xl border border-zinc-800/60 bg-zinc-900/40 hover:bg-zinc-900/70 hover:border-zinc-700/60 transition-all"
              >
                {/* Service Details */}
                <div>
                  <h4 className="text-xs font-semibold text-white leading-tight">{service.name}</h4>
                  <p className="text-[11px] text-zinc-400 font-mono mt-0.5">
                    {service.ports} · {service.count} honeypot{service.count > 1 ? "s" : ""}
                  </p>
                </div>

                {/* Status & Action */}
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-emerald-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Active
                  </span>

                  <button
                    type="button"
                    onClick={() => handleConfigure(service.id)}
                    className="px-2.5 py-1 text-xs font-medium rounded-lg border border-zinc-700/80 bg-zinc-800/60 hover:bg-zinc-700/80 text-zinc-300 hover:text-white transition-colors cursor-pointer"
                  >
                    {isSaved ? (
                      <span className="flex items-center gap-1 text-emerald-400">
                        <Check className="h-3 w-3" /> Ready
                      </span>
                    ) : (
                      "Configure"
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
