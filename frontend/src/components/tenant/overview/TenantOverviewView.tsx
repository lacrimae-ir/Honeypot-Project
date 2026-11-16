"use client";

import React, { useState } from "react";
import { TenantOverviewHeader } from "./TenantOverviewHeader";
import { TenantOverviewKpis } from "./TenantOverviewKpis";
import { TenantAttackVelocityChart } from "./TenantAttackVelocityChart";
import { TenantThreatDistribution } from "./TenantThreatDistribution";
import { TenantNodeFleetGrid } from "./TenantNodeFleetGrid";
import { TenantOriginGeoCard } from "./TenantOriginGeoCard";
import { TenantCriticalAlerts } from "./TenantCriticalAlerts";
import { TenantQuickActions } from "./TenantQuickActions";

interface TenantOverviewViewProps {
  onNavigateTab: (tabId: string) => void;
}

export const TenantOverviewView: React.FC<TenantOverviewViewProps> = ({ onNavigateTab }) => {
  const [timeRange, setTimeRange] = useState("30d");

  return (
    <div className="space-y-6">
      {/* 1. Header with Title, Metadata Pill & Controls */}
      <TenantOverviewHeader timeRange={timeRange} onTimeRangeChange={setTimeRange} />

      {/* 2. Top Executive 4 KPI Metric Cards */}
      <TenantOverviewKpis />

      {/* 3. Middle Row 1: Attack Velocity Trend & Threat Severity Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 xl:col-span-8 flex flex-col h-full">
          <TenantAttackVelocityChart />
        </div>
        <div className="lg:col-span-5 xl:col-span-4 flex flex-col h-full">
          <TenantThreatDistribution />
        </div>
      </div>

      {/* 4. Middle Row 2: Deployed Sensor Fleet Grid & Top Attacker Origins */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 xl:col-span-8 flex flex-col h-full">
          <TenantNodeFleetGrid />
        </div>
        <div className="lg:col-span-5 xl:col-span-4 flex flex-col h-full">
          <TenantOriginGeoCard />
        </div>
      </div>

      {/* 5. Bottom Row: Live Threat Alerts & Quick Operations Hub */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 xl:col-span-8 flex flex-col h-full">
          <TenantCriticalAlerts />
        </div>
        <div className="lg:col-span-5 xl:col-span-4 flex flex-col h-full">
          <TenantQuickActions onNavigateTab={onNavigateTab} />
        </div>
      </div>
    </div>
  );
};
