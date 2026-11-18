"use client";

import React, { useState } from "react";
import {
  Zap,
  Play,
  Pause,
  RotateCcw,
  Terminal,
  ChevronDown,
  ChevronUp,
  Flame,
  Radio,
  Copy,
  Check,
} from "lucide-react";
import { useTelemetry } from "@/context/TelemetryContext";

export const LiveSimulatorWidget: React.FC = () => {
  const {
    snapshot,
    hitCount,
    lastAttack,
    latestAlertBadge,
    isStreaming,
    isLoading,
    triggerHit,
    triggerBurst,
    resetStore,
    toggleStream,
  } = useTelemetry();

  const [isOpen, setIsOpen] = useState(false);
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);

  const curlCmd = `curl -X POST http://localhost:3000/api/telemetry -H "Content-Type: application/json" -d '{"service":"SSH","severity":"CRITICAL","targetNode":"ssh-01","sourceIp":"185.220.101.44"}'`;
  const powershellCmd = `Invoke-RestMethod -Uri http://localhost:3000/api/telemetry -Method Post -ContentType "application/json" -Body '{"service":"SSH","severity":"CRITICAL"}'`;

  const copyToClipboard = (cmd: string, key: string) => {
    navigator.clipboard.writeText(cmd);
    setCopiedCmd(key);
    setTimeout(() => setCopiedCmd(null), 2000);
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 font-sans">
      {/* Toast Notification when hit arrives */}
      {latestAlertBadge && (
        <div className="mb-2 flex items-center gap-2.5 px-3.5 py-2 rounded-lg bg-rose-500/15 border border-rose-500/40 text-rose-200 text-xs shadow-xl backdrop-blur-md animate-bounce">
          <Radio className="h-4 w-4 text-rose-400 animate-pulse" />
          <span className="font-mono font-semibold">Incoming Hit:</span>
          <span className="font-mono text-white bg-rose-500/30 px-1.5 py-0.5 rounded">
            {latestAlertBadge}
          </span>
          {lastAttack && (
            <span className="text-zinc-300 hidden sm:inline">
              ({lastAttack.service} → {lastAttack.targetNode})
            </span>
          )}
        </div>
      )}

      {/* Main Console Box */}
      {isOpen ? (
        <div className="w-[360px] sm:w-[420px] rounded-xl border border-sky-500/30 bg-[#0c101d]/95 backdrop-blur-xl shadow-2xl text-zinc-100 p-4.5 space-y-3.5 transition-all">
          {/* Console Header */}
          <div className="flex items-center justify-between pb-2.5 border-b border-zinc-800">
            <div className="flex items-center gap-2">
              <div className="relative">
                <Zap className="h-4 w-4 text-sky-400" />
                <span className="absolute -top-0.5 -right-0.5 h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
              </div>
              <h3 className="text-xs font-bold font-mono tracking-wider uppercase text-sky-400">
                Attack Simulator HUD
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-800 text-zinc-300 border border-zinc-700">
                Hits: <strong className="text-emerald-400 font-bold">{hitCount}</strong>
              </span>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-1 rounded text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
                title="Minimize Console"
              >
                <ChevronDown className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Real-time stats summary */}
          <div className="grid grid-cols-2 gap-2 text-xs font-mono">
            <div className="bg-zinc-900/80 border border-zinc-800 rounded-lg p-2.5">
              <span className="text-[10px] text-zinc-400 block">Total Ingested Events</span>
              <span className="text-sm font-bold text-white">
                {snapshot ? snapshot.totalEvents.toLocaleString() : "4,812,940"}
              </span>
            </div>
            <div className="bg-zinc-900/80 border border-zinc-800 rounded-lg p-2.5">
              <span className="text-[10px] text-zinc-400 block">Unique Attackers</span>
              <span className="text-sm font-bold text-sky-400">
                {snapshot ? snapshot.uniqueIpsCount.toLocaleString() : "68,421"}
              </span>
            </div>
          </div>

          {/* Interactive Trigger Buttons */}
          <div className="space-y-2">
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                disabled={isLoading}
                onClick={() => triggerHit()}
                className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-sky-500/15 hover:bg-sky-500/25 border border-sky-500/30 text-sky-300 text-xs font-medium font-mono transition-all active:scale-95 cursor-pointer disabled:opacity-50"
              >
                <Zap className="h-3.5 w-3.5 text-sky-400" />
                <span>Hit 1 Attack</span>
              </button>

              <button
                type="button"
                disabled={isLoading}
                onClick={() => triggerBurst(10)}
                className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-rose-300 text-xs font-medium font-mono transition-all active:scale-95 cursor-pointer disabled:opacity-50"
              >
                <Flame className="h-3.5 w-3.5 text-rose-400" />
                <span>Burst 10 Hits</span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={toggleStream}
                className={`flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-medium font-mono transition-all cursor-pointer ${
                  isStreaming
                    ? "bg-amber-500/20 border-amber-500/40 text-amber-300 hover:bg-amber-500/30"
                    : "bg-emerald-500/15 border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/25"
                }`}
              >
                {isStreaming ? (
                  <>
                    <Pause className="h-3.5 w-3.5 text-amber-400" />
                    <span>Stop Auto Flow</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5 text-emerald-400" />
                    <span>Stream (1.2s/hit)</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={resetStore}
                className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-zinc-800/80 hover:bg-zinc-800 border border-zinc-700 text-zinc-300 text-xs font-mono transition-all active:scale-95 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5 text-zinc-400" />
                <span>Reset Telemetry</span>
              </button>
            </div>
          </div>

          {/* Last Intercepted Attack Card */}
          {lastAttack && (
            <div className="rounded-lg bg-zinc-950/80 border border-zinc-800 p-2.5 text-[11px] font-mono space-y-1">
              <div className="flex items-center justify-between text-zinc-400">
                <span className="text-zinc-500 uppercase tracking-wider text-[10px]">
                  Last Ingested Hit:
                </span>
                <span className="text-sky-400 font-bold">{lastAttack.id}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white font-medium">
                  {lastAttack.sourceIp} ({lastAttack.countryCode})
                </span>
                <span
                  className={`px-1.5 py-0.2 rounded text-[10px] font-bold ${
                    lastAttack.severity === "CRITICAL"
                      ? "text-rose-400 bg-rose-500/20"
                      : "text-amber-400 bg-amber-500/20"
                  }`}
                >
                  {lastAttack.severity}
                </span>
              </div>
              <p className="text-zinc-400 truncate text-[10px]">{lastAttack.pattern}</p>
            </div>
          )}

          {/* Terminal Command Examples for CLI testing */}
          <div className="pt-2 border-t border-zinc-800 space-y-1.5">
            <div className="flex items-center justify-between text-[11px] text-zinc-400">
              <span className="flex items-center gap-1 font-mono">
                <Terminal className="h-3 w-3 text-sky-400" /> CLI Hit Endpoint:
              </span>
              <span className="text-[10px] text-zinc-500 font-mono">POST /api/telemetry</span>
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between bg-black/60 rounded px-2 py-1.5 text-[10px] font-mono border border-zinc-800/80">
                <span className="text-zinc-300 truncate mr-2">PowerShell: Invoke-RestMethod</span>
                <button
                  type="button"
                  onClick={() => copyToClipboard(powershellCmd, "ps")}
                  className="text-zinc-400 hover:text-white p-1"
                  title="Copy PowerShell Command"
                >
                  {copiedCmd === "ps" ? (
                    <Check className="h-3 w-3 text-emerald-400" />
                  ) : (
                    <Copy className="h-3 w-3" />
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between bg-black/60 rounded px-2 py-1.5 text-[10px] font-mono border border-zinc-800/80">
                <span className="text-zinc-300 truncate mr-2">
                  cURL: curl -X POST /api/telemetry
                </span>
                <button
                  type="button"
                  onClick={() => copyToClipboard(curlCmd, "curl")}
                  className="text-zinc-400 hover:text-white p-1"
                  title="Copy cURL Command"
                >
                  {copiedCmd === "curl" ? (
                    <Check className="h-3 w-3 text-emerald-400" />
                  ) : (
                    <Copy className="h-3 w-3" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Floating Button Trigger */
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="group relative flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-[#0c101d] border border-sky-500/40 hover:border-sky-400 text-sky-400 shadow-xl shadow-sky-950/50 hover:bg-sky-950/40 transition-all active:scale-95 cursor-pointer backdrop-blur-md"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span
              className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                isStreaming ? "bg-amber-400" : "bg-emerald-400"
              }`}
            />
            <span
              className={`relative inline-flex rounded-full h-2.5 w-2.5 ${
                isStreaming ? "bg-amber-500" : "bg-emerald-500"
              }`}
            />
          </span>

          <Zap className="h-4 w-4 text-sky-400 transition-transform group-hover:scale-110" />

          <span className="text-xs font-mono font-bold tracking-wide uppercase">
            Attack Simulator
          </span>

          {hitCount > 0 && (
            <span className="font-mono text-[10px] bg-sky-500/20 text-sky-300 px-1.5 py-0.5 rounded-full border border-sky-500/30">
              +{hitCount}
            </span>
          )}

          <ChevronUp className="h-3.5 w-3.5 text-zinc-400 group-hover:text-white" />
        </button>
      )}
    </div>
  );
};
