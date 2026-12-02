"use client";

import React from "react";
import { ABOUT_PILLARS } from "../../data/aboutData";

export const AboutWhyItMatters: React.FC = () => {
  return (
    <div className="rounded-xl border border-zinc-700/80 bg-[#0e1320] p-6 sm:p-8 shadow-sm space-y-8">
      {/* Top Split: Narrative & Callout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left: Why it matters description */}
        <div className="lg:col-span-6 pr-0 lg:pr-6">
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
            Why it matters
          </h2>
          <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
            Cyber attacks are constantly evolving. By sharing real attack data and insights, we help
            security teams, researchers, and the global community stay ahead of emerging threats and
            build a more resilient digital world.
          </p>
        </div>

        {/* Right: Big Quote Statement with left divider */}
        <div className="lg:col-span-6 lg:border-l lg:border-zinc-700/80 lg:pl-8 flex flex-col justify-center">
          <blockquote className="text-xl sm:text-2xl font-semibold tracking-tight text-white leading-snug">
            &ldquo;More visibility. More intelligence. A safer internet.&rdquo;
          </blockquote>
          <span className="mt-2 text-xs font-mono text-zinc-500">Global Honeypot Network</span>
        </div>
      </div>

      {/* Bottom 4 Feature Pillars */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-4 border-t border-zinc-800/80">
        {ABOUT_PILLARS.map((pillar) => (
          <div key={pillar.title} className="space-y-2">
            <h3 className="text-sm font-semibold text-white tracking-tight">{pillar.title}</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">{pillar.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
