"use client";

import React, { useState } from "react";
import { ArrowRight, ArrowUpRight, FileText, Mail, Code2, Check } from "lucide-react";
import { ABOUT_CHANNELS } from "../../data/aboutData";

export const AboutCtaChannels: React.FC = () => {
  const [contactClicked, setContactClicked] = useState(false);

  const handleContactClick = () => {
    setContactClicked(true);
    window.location.href = "mailto:info@honeypot.org?subject=Global%20Honeypot%20Network%20Inquiry";
    setTimeout(() => setContactClicked(false), 2500);
  };

  const getChannelIcon = (type: string) => {
    switch (type) {
      case "github":
        return <Code2 className="h-4 w-4 text-sky-400" />;
      case "docs":
        return <FileText className="h-4 w-4 text-sky-400" />;
      case "email":
        return <Mail className="h-4 w-4 text-sky-400" />;
      default:
        return <FileText className="h-4 w-4 text-sky-400" />;
    }
  };

  return (
    <div className="rounded-xl border border-zinc-700/80 bg-[#0e1320] p-6 sm:p-8 shadow-sm">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Column: Heading, Subtext, Contact Us Button */}
        <div className="lg:col-span-6 flex flex-col justify-between space-y-5">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
              Help make the internet safer.
            </h2>
            <p className="mt-2 text-sm text-zinc-400 leading-relaxed max-w-md">
              Explore our data, contribute to our research, or partner with us to make a greater
              impact.
            </p>
          </div>

          <div>
            <button
              onClick={handleContactClick}
              className="inline-flex items-center gap-2 rounded-lg bg-sky-600 hover:bg-sky-500 text-white px-4 py-2 text-xs font-semibold shadow-sm transition-colors cursor-pointer"
            >
              {contactClicked ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>Opening Mail...</span>
                </>
              ) : (
                <>
                  <span>Contact us</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Column: 3 Channel Links with Dividers */}
        <div className="lg:col-span-6 divide-y divide-zinc-800/80 rounded-lg border border-zinc-800/60 bg-[#0a0e18] overflow-hidden">
          {ABOUT_CHANNELS.map((ch) => (
            <a
              key={ch.name}
              href={ch.href}
              target={ch.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="group flex items-center justify-between p-3.5 sm:px-5 hover:bg-zinc-800/30 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-zinc-800/80 border border-zinc-700/60 text-zinc-300 group-hover:text-sky-400 transition-colors">
                  {getChannelIcon(ch.icon)}
                </div>
                <span className="text-xs font-semibold text-zinc-200 group-hover:text-white transition-colors">
                  {ch.name}
                </span>
              </div>

              <div className="flex items-center gap-2 text-xs">
                <span className="font-mono text-zinc-400 text-[11px] group-hover:text-zinc-300 transition-colors">
                  {ch.note}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500 group-hover:text-sky-400 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};
