"use client";

import React, { useState } from "react";
import { Server, ShieldCheck } from "lucide-react";
import { useTelemetry } from "@/context/TelemetryContext";

interface FleetNode {
  id: string;
  name: string;
  service: string;
  port: string;
  type: string;
  location: string;
  uptime: string;
  volume: string;
  events: string;
  status: "Online" | "Degraded" | "Maintenance";
}

const DEFAULT_FLEET_NODES: FleetNode[] = [
  {
    id: "node-1",
    name: "ssh-01",
    service: "SSH",
    port: "Port 22",
    type: "Low Interaction",
    location: "Singapore",
    uptime: "99.98%",
    volume: "278.4 GB",
    events: "1.42M",
    status: "Online",
  },
  {
    id: "node-2",
    name: "web-01",
    service: "HTTP/HTTPS",
    port: "Ports 80/443",
    type: "Low Interaction",
    location: "United States",
    uptime: "100.0%",
    volume: "212.7 GB",
    events: "1.18M",
    status: "Online",
  },
  {
    id: "node-3",
    name: "rdp-01",
    service: "RDP",
    port: "Port 3389",
    type: "Med Interaction",
    location: "Germany",
    uptime: "99.90%",
    volume: "186.5 GB",
    events: "820K",
    status: "Online",
  },
  {
    id: "node-4",
    name: "telnet-01",
    service: "Telnet",
    port: "Port 23",
    type: "Low Interaction",
    location: "Brazil",
    uptime: "99.70%",
    volume: "102.3 GB",
    events: "480K",
    status: "Online",
  },
  {
    id: "node-5",
    name: "ftp-01",
    service: "FTP",
    port: "Port 21",
    type: "Low Interaction",
    location: "Japan",
    uptime: "100.0%",
    volume: "67.8 GB",
    events: "250K",
    status: "Online",
  },
  {
    id: "node-6",
    name: "mysql-01",
    service: "MySQL",
    port: "Port 3306",
    type: "Low Interaction",
    location: "United Kingdom",
    uptime: "99.95%",
    volume: "56.3 GB",
    events: "190K",
    status: "Online",
  },
];

export const TenantNodeFleetGrid: React.FC = () => {
  const { snapshot, lastAttack } = useTelemetry();
  const [selectedNode, setSelectedNode] = useState<string | null>(null);

  const nodeStats = snapshot?.nodeStats;

  return (
    <div className="rounded-xl border border-zinc-800/80 bg-[#0e1320] p-5 shadow-sm flex flex-col justify-between h-full">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-zinc-800/60">
        <div className="flex items-center gap-2">
          <Server className="h-4 w-4 text-sky-400" />
          <div>
            <h3 className="text-sm font-semibold text-white tracking-tight">
              Deployed Sensor Node Fleet
            </h3>
            <p className="text-[11px] text-zinc-400 mt-0.5">
              Live status and operational health of your 6 primary decoy sensors
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-mono font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          All 6 Active
        </span>
      </div>

      {/* Grid of Nodes */}
      <div className="my-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {DEFAULT_FLEET_NODES.map((node) => {
          const isSelected = selectedNode === node.id;
          const liveNode = nodeStats ? nodeStats[node.name] : null;

          const isJustHit = lastAttack && lastAttack.targetNode === node.name;

          const eventsDisplay = liveNode
            ? liveNode.eventsCount >= 1000000
              ? `${(liveNode.eventsCount / 1000000).toFixed(2)}M`
              : `${(liveNode.eventsCount / 1000).toFixed(0)}K`
            : node.events;

          const volumeDisplay = liveNode ? `${liveNode.volumeGb.toFixed(1)} GB` : node.volume;

          return (
            <div
              key={node.id}
              onClick={() => setSelectedNode(isSelected ? null : node.id)}
              className={`p-3 rounded-xl border transition-all duration-300 cursor-pointer ${
                isJustHit
                  ? "border-sky-400 bg-sky-950/25 ring-1 ring-sky-400/40 shadow-lg shadow-sky-950/50"
                  : isSelected
                    ? "border-sky-500/80 bg-zinc-900 shadow-[0_0_12px_rgba(56,189,248,0.15)]"
                    : "border-zinc-800/70 bg-zinc-900/50 hover:border-zinc-700/80 hover:bg-zinc-900/80"
              }`}
            >
              {/* Node Title & Status */}
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-xs font-bold text-white font-mono">{node.name}</span>
                  <span className="text-[10px] text-zinc-400 ml-1.5 font-mono">({node.port})</span>
                </div>
                <span className="inline-flex items-center gap-1 text-[10px] font-mono text-emerald-400">
                  <span
                    className={`h-1.5 w-1.5 rounded-full bg-emerald-400 ${
                      isJustHit ? "animate-ping" : ""
                    }`}
                  />
                  {node.status}
                </span>
              </div>

              {/* Location & Service */}
              <div className="mt-2 flex items-center justify-between text-xs">
                <span className="text-zinc-300 text-[11px] truncate max-w-[120px] font-medium">
                  {node.location}
                </span>
                <span className="text-[10px] font-mono text-sky-400 px-1.5 py-0.5 rounded bg-sky-500/10 border border-sky-500/20">
                  {node.service}
                </span>
              </div>

              {/* Metrics Row: Uptime, Volume, Events */}
              <div className="mt-3 pt-2 border-t border-zinc-800/60 grid grid-cols-3 gap-1 text-center font-mono">
                <div>
                  <div className="text-[9px] text-zinc-500">Uptime</div>
                  <div className="text-[11px] font-semibold text-emerald-400">{node.uptime}</div>
                </div>
                <div>
                  <div className="text-[9px] text-zinc-500">Volume</div>
                  <div
                    className={`text-[11px] font-semibold transition-colors duration-300 ${
                      isJustHit ? "text-sky-300" : "text-zinc-200"
                    }`}
                  >
                    {volumeDisplay}
                  </div>
                </div>
                <div>
                  <div className="text-[9px] text-zinc-500">Events</div>
                  <div
                    className={`text-[11px] font-semibold transition-colors duration-300 ${
                      isJustHit ? "text-emerald-300" : "text-sky-400"
                    }`}
                  >
                    {eventsDisplay}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer Info */}
      <div className="pt-2 border-t border-zinc-800/60 flex items-center justify-between text-[11px] text-zinc-400">
        <span className="flex items-center gap-1.5">
          <ShieldCheck className="h-3.5 w-3.5 text-sky-400" />
          <span>Distributed across 6 global hosting regions</span>
        </span>
        <span className="font-mono text-zinc-500">Auto-failover enabled</span>
      </div>
    </div>
  );
};
