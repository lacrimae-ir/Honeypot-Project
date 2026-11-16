"use client";

import React from "react";
import { Shield, Lock, LogOut } from "lucide-react";

interface NavbarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  currentUser?: "admin" | "tenant" | null;
  onLogout?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onTabChange,
  currentUser,
  onLogout,
}) => {
  const navItems = [
    { id: "overview", label: "Overview" },
    { id: "attack-map", label: "Attack Map" },
    { id: "service-overview", label: "Service Overview" },
    { id: "threat-intel", label: "Threat Intelligence" },
    { id: "reports", label: "Reports" },
    { id: "about", label: "About" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-800/80 bg-[#090d16]/95 backdrop-blur-md">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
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
                <span className="hidden sm:inline-flex items-center px-1.5 py-0.2 rounded text-[10px] font-mono font-medium bg-sky-500/10 text-sky-400 border border-sky-500/20">
                  v2.4
                </span>
              </div>
              <p className="text-[10px] text-zinc-400 hidden sm:block whitespace-nowrap">
                Real attacks. Real data. A safer internet.
              </p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="hidden md:flex items-center space-x-0.5 lg:space-x-1 shrink-0">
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

          {/* Right User Session & Actions */}
          <div className="flex items-center gap-2.5 shrink-0">
            {currentUser ? (
              <div className="flex items-center gap-2">
                <span className="hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-sky-500/10 text-sky-400 border border-sky-500/30 uppercase">
                  {currentUser}
                </span>
                <button
                  onClick={onLogout}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-zinc-900 hover:bg-rose-950/40 text-zinc-300 hover:text-rose-400 border border-zinc-800 hover:border-rose-500/40 transition-colors cursor-pointer"
                  title="Log Out"
                >
                  <LogOut className="h-3 w-3" />
                  <span>Log Out</span>
                </button>
              </div>
            ) : (
              <button
                onClick={() => onTabChange("login")}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-sky-500/10 hover:bg-sky-500/20 text-sky-400 hover:text-sky-300 border border-sky-500/30 shadow-[0_0_12px_rgba(56,189,248,0.15)] transition-all cursor-pointer"
              >
                <Lock className="h-3 w-3" />
                <span>Sign In</span>
              </button>
            )}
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
