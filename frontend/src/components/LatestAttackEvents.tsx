"use client";

import React from "react";
import { ArrowUpRight, Play, Pause, Terminal } from "lucide-react";
import { useTelemetry } from "@/context/TelemetryContext";
import { AttackEvent } from "../types/honeypot";

export const LatestAttackEvents: React.FC = () => {
  const { snapshot, lastAttack, isStreaming, toggleStream } = useTelemetry();

  // If live attacks exist from telemetryStore, convert to AttackEvent format
  const displayEvents: AttackEvent[] = snapshot?.recentAlerts?.length
    ? snapshot.recentAlerts.slice(0, 6).map((atk) => ({
        id: atk.id,
        attackType: atk.cveOrType || atk.pattern,
        sourceIp: atk.sourceIp,
        targetService: atk.service,
        port: atk.targetNode,
        country: atk.country,
        time: atk.time,
        volume: 1,
      }))
    : [];

  return (
    <div className="h-full flex-1 flex flex-col justify-between rounded-xl border border-zinc-800/80 bg-[#0e1320] p-5 shadow-sm">
      {/* Header */}
      <div>
        <div className="flex items-start justify-between pb-3">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-semibold text-white tracking-tight">
                Latest Attack Events
              </h2>
              <button
                onClick={toggleStream}
                className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium border transition-colors cursor-pointer ${
                  isStreaming
                    ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20 hover:bg-emerald-500/20"
                    : "bg-amber-500/10 text-amber-400 border-amber-500/20 hover:bg-amber-500/20"
                }`}
                title={isStreaming ? "Pause Live Stream" : "Resume Live Stream"}
              >
                {isStreaming ? (
                  <>
                    <Pause className="h-2.5 w-2.5" /> Stream Active
                  </>
                ) : (
                  <>
                    <Play className="h-2.5 w-2.5" /> Paused
                  </>
                )}
              </button>
            </div>
            <p className="mt-0.5 text-xs text-zinc-400">
              Real-time Honeypot Telemetry · All times UTC
            </p>
          </div>

          <a
            href="#events-feed"
            className="group inline-flex items-center gap-1 text-xs font-medium text-sky-400 hover:text-sky-300 transition-colors"
          >
            <span>View all</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Attack Events List (Live or Empty Baseline) */}
        {displayEvents.length === 0 ? (
          <div className="py-12 flex flex-col items-center justify-center text-center border-t border-zinc-800/70">
            <div className="h-9 w-9 rounded-full bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 mb-2">
              <Terminal className="h-4 w-4" />
            </div>
            <p className="text-xs font-medium text-zinc-300">Awaiting live attack traffic</p>
            <p className="text-[11px] text-zinc-500 mt-0.5">
              Trigger hits from the Attack Simulator HUD to capture real-time telemetry
            </p>
          </div>
        ) : (
          <div className="divide-y divide-zinc-800/70 border-t border-zinc-800/70">
            {displayEvents.map((event) => {
              const isJustHit = lastAttack && lastAttack.id === event.id;

              return (
                <div
                  key={event.id}
                  className={`group flex items-center justify-between py-3 transition-colors duration-300 ${
                    isJustHit ? "bg-sky-500/15" : "hover:bg-zinc-800/20"
                  }`}
                >
                  {/* Left: Attack Type & IP Target */}
                  <div className="min-w-0 pr-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-zinc-200 group-hover:text-white transition-colors truncate">
                        {event.attackType}
                      </span>
                      {isJustHit && (
                        <span className="text-[9px] font-mono font-bold px-1 rounded bg-sky-500/30 text-sky-300 border border-sky-400/40">
                          NEW
                        </span>
                      )}
                    </div>

                    <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[11px] font-mono text-zinc-400">
                      <span className="text-zinc-300">{event.sourceIp}</span>
                      <span className="text-zinc-600">→</span>
                      <span className="rounded bg-zinc-800/80 px-1.5 py-0.2 text-[10px] text-zinc-300 border border-zinc-700/60">
                        {event.targetService} ({event.port})
                      </span>
                    </div>
                  </div>

                  {/* Right: Country, Time & Attack Count */}
                  <div className="flex flex-col items-end pl-2 text-right">
                    <span className="font-mono text-xs font-bold text-white tracking-tight">
                      {event.volume.toLocaleString()}
                    </span>
                    <div className="mt-0.5 flex items-center gap-1 text-[11px] text-zinc-400">
                      <span>{event.country}</span>
                      <span className="text-zinc-600">·</span>
                      <span className="font-mono text-zinc-500">{event.time}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Footer Info */}
      <div className="mt-auto pt-3 border-t border-zinc-800/70 flex items-center justify-between text-[11px] text-zinc-500">
        <span className="flex items-center gap-1.5">
          <Terminal className="h-3 w-3 text-zinc-500" />
          Auto-triaged by CTI Classifier
        </span>
      </div>
    </div>
  );
};
