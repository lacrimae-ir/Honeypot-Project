"use client";

import React from "react";
import { Clock, Globe, ShieldCheck, Users } from "lucide-react";

export const AboutMissionCard: React.FC = () => {
  const highlights = [
    { label: "Real-time attack data", icon: Clock },
    { label: "Global coverage", icon: Globe },
    { label: "Actionable intelligence", icon: ShieldCheck },
    { label: "Open for a safer internet", icon: Users },
  ];

  return (
    <div className="rounded-xl border border-zinc-700/80 bg-[#0e1320] p-6 sm:p-8 shadow-sm">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Big Mission Headline */}
        <div className="lg:col-span-6 flex flex-col justify-between">
          <div>
            <span className="text-xs font-medium text-zinc-400">Our mission</span>
            <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-white leading-snug">
              Collect, analyze, and share real-world cyber threat data. Build stronger defenses,
              together.
            </h2>
            <p className="mt-4 text-sm text-zinc-400 leading-relaxed max-w-xl">
              We turn data from honeypots around the globe into better detection, stronger defenses,
              and a faster response.
            </p>
          </div>
        </div>

        {/* Right Column: Mission Paragraph & 4 Feature Checkpoints */}
        <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
          <p className="text-sm text-zinc-300 leading-relaxed">
            The Global Honeypot Network is a worldwide distributed network of honeypots that
            captures and analyzes cyber attacks in real time. We provide actionable intelligence,
            threat insights, and open data to help individuals, organizations, and researchers build
            a safer and more resilient digital world.
          </p>

          {/* 2x2 Feature Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex items-center gap-2.5">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-sky-500/10 border border-sky-500/20 text-sky-400">
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className="text-xs font-medium text-zinc-200">{item.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
