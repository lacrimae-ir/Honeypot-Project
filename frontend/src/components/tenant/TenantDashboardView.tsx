"use client";

import React, { useState } from "react";
import { TenantNavbar } from "./TenantNavbar";
import { TenantReportsView } from "./TenantReportsView";
import { TenantDataUsageView } from "./TenantDataUsageView";
import { TenantSettingsView } from "./settings/TenantSettingsView";
import { TenantOverviewView } from "./overview/TenantOverviewView";
import { TenantHeader } from "./TenantHeader";
import { TenantKpis } from "./TenantKpis";
import { TenantServiceDonut } from "./TenantServiceDonut";
import { TenantTrendChart } from "./TenantTrendChart";
import { TenantTopServices } from "./TenantTopServices";
import { TenantRecentEvents } from "./TenantRecentEvents";
import { TenantDownloadRequests } from "./TenantDownloadRequests";
import { TenantHoneypotsTable } from "./TenantHoneypotsTable";
import { TenantDownloadBanner } from "./TenantDownloadBanner";
import { TenantFooterBanner } from "./TenantFooterBanner";

interface TenantDashboardViewProps {
  onLogout: () => void;
  onSwitchToAdmin?: () => void;
}

export const TenantDashboardView: React.FC<TenantDashboardViewProps> = ({ onLogout }) => {
  const [timeRange, setTimeRange] = useState("30d");
  const [activeTab, setActiveTab] = useState(() => {
    if (typeof window !== "undefined") {
      const hash = window.location.hash.replace("#", "");
      if (hash.startsWith("tenant-")) {
        return hash.replace("tenant-", "");
      }
    }
    return "overview";
  });

  React.useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.replace("#", "");
      if (hash.startsWith("tenant-")) {
        setActiveTab(hash.replace("tenant-", ""));
      }
    };
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    if (typeof window !== "undefined") {
      window.location.hash = `tenant-${tabId}`;
    }
  };

  return (
    <div className="min-h-screen bg-[#090d16] text-zinc-100 selection:bg-sky-500/30 selection:text-sky-200">
      {/* Top Horizontal Navbar (Matching Admin Dashboard Theme) */}
      <TenantNavbar activeTab={activeTab} onTabChange={handleTabChange} onLogout={onLogout} />

      {/* Main Container */}
      <main className="w-full px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {activeTab === "overview" ? (
          /* Executive Tenant Overview View */
          <TenantOverviewView onNavigateTab={handleTabChange} />
        ) : activeTab === "settings" ? (
          /* Tenant Settings Dashboard View */
          <TenantSettingsView />
        ) : activeTab === "data-usage" ? (
          /* Data Usage & Requests Dashboard View */
          <TenantDataUsageView />
        ) : activeTab === "reports" ? (
          /* Reports Dashboard View */
          <TenantReportsView />
        ) : (
          /* Honeypot Data Contributor View */
          <>
            {/* Row 1: Header with Tenant Identity Pill & Date Range Picker */}
            <TenantHeader timeRange={timeRange} onTimeRangeChange={setTimeRange} />

            {/* Row 2: 4 Top KPI Cards */}
            <TenantKpis />

            {/* Row 3: Middle Row (Donut Overview, Line Trend, Top Services) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              <div className="flex flex-col h-full">
                <TenantServiceDonut />
              </div>
              <div className="flex flex-col h-full">
                <TenantTrendChart />
              </div>
              <div className="flex flex-col h-full md:col-span-2 lg:col-span-1">
                <TenantTopServices />
              </div>
            </div>

            {/* Row 4: Recent Events & Data Download Requests */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
              <div className="flex flex-col h-full">
                <TenantRecentEvents />
              </div>
              <div className="flex flex-col h-full">
                <TenantDownloadRequests />
              </div>
            </div>

            {/* Row 5: Your Contributed Honeypots (Table) & Need More Data (CTA Banner) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-8 flex flex-col h-full">
                <TenantHoneypotsTable />
              </div>
              <div className="lg:col-span-4 flex flex-col h-full">
                <TenantDownloadBanner />
              </div>
            </div>
          </>
        )}

        {/* Footer Callout Banner */}
        <TenantFooterBanner />
      </main>
    </div>
  );
};
