"use client";

import React, { useState, useSyncExternalStore } from "react";
import { Navbar } from "../components/Navbar";
import { PageHeader } from "../components/PageHeader";
import { KpiCards } from "../components/KpiCards";
import { GlobalAttackMap } from "../components/GlobalAttackMap";
import { LatestAttackEvents } from "../components/LatestAttackEvents";
import { AttacksByService } from "../components/AttacksByService";
import { AttacksTrendChart } from "../components/AttacksTrendChart";
import { TopTargetedServices } from "../components/TopTargetedServices";
import { HoneypotServicesTable } from "../components/HoneypotServicesTable";
import { FooterBanner } from "../components/FooterBanner";
import { ThreatIntelligenceView } from "../components/threat-intel/ThreatIntelligenceView";
import { AboutView } from "../components/about/AboutView";
import { AttackMapView } from "../components/attack-map/AttackMapView";
import { ServiceOverviewView } from "../components/service-overview/ServiceOverviewView";
import { LoginView } from "../components/auth/LoginView";
import { TenantDashboardView } from "../components/tenant/TenantDashboardView";
import { TenantReportsView } from "../components/tenant/TenantReportsView";
import { SettingsView } from "../components/settings/SettingsView";
import { TelemetryProvider } from "../context/TelemetryContext";
import { LiveSimulatorWidget } from "../components/common/LiveSimulatorWidget";
import { KPI_METRICS } from "../data/mockData";
import { KpiMetric } from "../types/honeypot";

const emptySubscribe = () => () => {};

const subscribeToHash = (callback: () => void) => {
  window.addEventListener("hashchange", callback);
  return () => window.removeEventListener("hashchange", callback);
};

const getHashSnapshot = () => {
  return window.location.hash.replace("#", "");
};

const getServerHashSnapshot = () => "";

const ADMIN_TABS = [
  "overview",
  "attack-map",
  "service-overview",
  "threat-intel",
  "threat-intelligence",
  "reports",
  "about",
  "settings",
];

const getCurrentUserFromHash = (hashStr: string): "admin" | "tenant" | null => {
  if (hashStr === "login" || hashStr === "logout") return null;

  if (hashStr === "admin" || hashStr.startsWith("admin-") || ADMIN_TABS.includes(hashStr)) {
    return "admin";
  }

  if (hashStr === "tenant" || hashStr.startsWith("tenant-")) {
    return "tenant";
  }

  if (typeof window !== "undefined") {
    const saved = sessionStorage.getItem("ghn_auth_role");
    if (saved === "admin" || saved === "tenant") return saved;
  }

  return null;
};

export default function HoneypotDashboardPage() {
  const isMounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const hash = useSyncExternalStore(subscribeToHash, getHashSnapshot, getServerHashSnapshot);

  const currentUser = getCurrentUserFromHash(hash);

  const [activeTabState, setActiveTabState] = useState<string>("service-overview");
  const activeTab = ADMIN_TABS.includes(hash.replace(/^admin-/, ""))
    ? hash.replace(/^admin-/, "")
    : activeTabState;

  const [timeRange, setTimeRange] = useState("24h");
  const [lastUpdated, setLastUpdated] = useState("Oct 30, 2024 · 05:12 UTC");
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [metrics, setMetrics] = useState<KpiMetric[]>(KPI_METRICS);

  const handleLoginSuccess = (role: "admin" | "tenant") => {
    if (typeof window !== "undefined") {
      sessionStorage.setItem("ghn_auth_role", role);
      window.location.hash = role === "tenant" ? "tenant-overview" : "service-overview";
    }
  };

  const handleLogout = () => {
    if (typeof window !== "undefined") {
      sessionStorage.removeItem("ghn_auth_role");
      window.location.hash = "login";
      window.history.pushState(null, "", "/#login");
    }
  };

  const handleTabChange = (tab: string) => {
    setActiveTabState(tab);
    if (typeof window !== "undefined") {
      window.location.hash = tab;
    }
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      const now = new Date();
      const hours = String(now.getUTCHours()).padStart(2, "0");
      const mins = String(now.getUTCMinutes()).padStart(2, "0");
      setLastUpdated(`Oct 30, 2024 · ${hours}:${mins} UTC`);
      setIsRefreshing(false);
    }, 500);
  };

  const handleTimeRangeChange = (range: string) => {
    setTimeRange(range);
    if (range === "1h") {
      setMetrics([
        {
          id: "total_attacks",
          label: "Total Attacks (1h)",
          value: "11,864",
          changePercent: 14,
          changeDirection: "up",
          comparisonText: "vs. previous 1h",
          isPositiveBad: true,
        },
        {
          id: "unique_ips",
          label: "Unique IPs",
          value: "2,185",
          changePercent: 8,
          changeDirection: "up",
          comparisonText: "vs. previous 1h",
          isPositiveBad: true,
        },
        {
          id: "countries",
          label: "Countries",
          value: "68",
          changePercent: 5,
          changeDirection: "up",
          comparisonText: "vs. previous 1h",
          isPositiveBad: false,
        },
      ]);
    } else if (range === "7d") {
      setMetrics([
        {
          id: "total_attacks",
          label: "Total Attacks (7d)",
          value: "1,942,810",
          changePercent: 42,
          changeDirection: "up",
          comparisonText: "vs. previous 7d",
          isPositiveBad: true,
        },
        {
          id: "unique_ips",
          label: "Unique IPs",
          value: "184,920",
          changePercent: 31,
          changeDirection: "up",
          comparisonText: "vs. previous 7d",
          isPositiveBad: true,
        },
        {
          id: "countries",
          label: "Countries",
          value: "164",
          changePercent: 12,
          changeDirection: "up",
          comparisonText: "vs. previous 7d",
          isPositiveBad: false,
        },
      ]);
    } else {
      setMetrics(KPI_METRICS);
    }
  };

  if (!isMounted) {
    return <div className="min-h-screen bg-[#090d16]" />;
  }

  if (!currentUser) {
    return (
      <main className="fixed inset-0 h-screen max-h-screen w-screen max-w-full overflow-hidden bg-[#090d16]">
        <LoginView onLoginSuccess={handleLoginSuccess} />
      </main>
    );
  }

  if (currentUser === "tenant") {
    return (
      <TelemetryProvider>
        <TenantDashboardView
          onLogout={handleLogout}
          onSwitchToAdmin={() => handleLoginSuccess("admin")}
        />
        <LiveSimulatorWidget />
      </TelemetryProvider>
    );
  }

  return (
    <TelemetryProvider>
      <div className="min-h-screen bg-[#090d16] text-zinc-100 selection:bg-sky-500/30 selection:text-sky-200">
        {/* Top Global Navigation */}
        <Navbar
          activeTab={activeTab}
          onTabChange={handleTabChange}
          currentUser={currentUser}
          onLogout={handleLogout}
        />

        {/* Main Container */}
        <main className="w-full px-4 sm:px-6 lg:px-8 py-6 space-y-6">
          {activeTab === "service-overview" ? (
            <ServiceOverviewView />
          ) : activeTab === "attack-map" ? (
            <AttackMapView />
          ) : activeTab === "about" ? (
            <AboutView />
          ) : activeTab === "threat-intel" || activeTab === "threat-intelligence" ? (
            <ThreatIntelligenceView />
          ) : activeTab === "reports" ? (
            <TenantReportsView />
          ) : activeTab === "settings" ? (
            <SettingsView />
          ) : (
            <>
              {/* Page Header with Time Range & Last Updated */}
              <PageHeader
                timeRange={timeRange}
                onTimeRangeChange={handleTimeRangeChange}
                lastUpdated={lastUpdated}
                onRefresh={handleRefresh}
                isRefreshing={isRefreshing}
              />

              {/* Row 1: KPI Metrics Band */}
              <KpiCards metrics={metrics} />

              {/* Row 2: Spatial Distribution (World Map) & Live Events Feed */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                <div className="lg:col-span-7 flex flex-col h-full">
                  <GlobalAttackMap />
                </div>
                <div className="lg:col-span-5 flex flex-col h-full">
                  <LatestAttackEvents />
                </div>
              </div>

              {/* Row 3: Middle Analytical Cards (Service Share, 7-day Trend, Top Ports) */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
                <AttacksByService />
                <AttacksTrendChart />
                <TopTargetedServices />
              </div>

              {/* Row 4: Honeypot Services Data Table */}
              <HoneypotServicesTable />

              {/* Footer Callout Strip & Platform Metadata */}
              <FooterBanner />
            </>
          )}
        </main>
      </div>
      <LiveSimulatorWidget />
    </TelemetryProvider>
  );
}
