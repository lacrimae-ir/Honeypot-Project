"use client";

import React from "react";
import { Shield, LogOut } from "lucide-react";

interface TenantNavbarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  onLogout: () => void;
}

export const TenantNavbar: React.FC<TenantNavbarProps> = ({ activeTab, onTabChange, onLogout }) => {
  const navItems = [
    { id: "overview", label: "Overview" },
    { id: "honeypot-data", label: "Honeypot Data" },
    { id: "data-usage", label: "Data Usage & Requests" },
    { id: "reports", label: "Reports" },
    { id: "settings", label: "Settings" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-800/80 bg-[#090d16]/95 backdrop-blur-md select-none">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Brand Logo & Tagline */}
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-700/60 bg-gradient-to-br from-zinc-800 to-zinc-900 shadow-inner">
              <Shield className="h-4.5 w-4.5 text-sky-400" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-semibold tracking-tight text-white text-sm whitespace-nowrap">
                  Global Honeypot Network
                </span>
                <span className="inline-flex items-center px-1.5 py-0.2 rounded text-[10px] font-mono font-medium bg-purple-500/10 text-purple-400 border border-purple-500/30">
                  Tenant
                </span>
              </div>
              <p className="text-[10px] text-zinc-400 hidden sm:block whitespace-nowrap">
                Real attacks. Real data. A safer internet.
              </p>
            </div>
          </div>

          {/* Navigation Tabs (Horizontal Top Navbar matching Admin theme) */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-1.5 shrink-0">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onTabChange(item.id)}
                  className={`relative px-2.5 lg:px-3 py-1.5 text-xs lg:text-[13px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    isActive ? "text-white font-semibold" : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute inset-x-2 lg:inset-x-2.5 -bottom-[21px] h-[2px] bg-gradient-to-r from-sky-500 to-cyan-400 shadow-[0_0_8px_rgba(56,189,248,0.6)]" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Controls: User Profile Badge & Log Out Button */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            {/* Tenant User Profile Badge */}
            <div className="hidden sm:flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/60 px-3 py-1 text-xs">
              <div className="flex h-5 w-5 items-center justify-center rounded-full bg-sky-500/20 text-sky-400 text-[10px] font-bold font-mono">
                CR
              </div>
              <div className="flex flex-col text-left">
                <span className="text-zinc-200 font-semibold text-[11px] leading-tight truncate max-w-[140px]">
                  CyberShield Lab
                </span>
                <span className="text-[9px] text-zinc-500 font-mono leading-none">Tenant</span>
              </div>
            </div>

            {/* Log Out Button */}
            <button
              onClick={onLogout}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-zinc-900 hover:bg-rose-950/40 text-zinc-300 hover:text-rose-400 border border-zinc-800 hover:border-rose-500/40 transition-colors cursor-pointer"
              title="Log Out to Sign In Page"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Log Out</span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Bar */}
        <div className="flex md:hidden overflow-x-auto py-2 space-x-2 border-t border-zinc-800/60 no-scrollbar">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`whitespace-nowrap px-3 py-1 text-xs rounded-md transition-colors ${
                  isActive
                    ? "bg-zinc-800 text-white font-medium"
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
