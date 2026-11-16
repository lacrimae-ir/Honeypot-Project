"use client";

import React, { useState } from "react";
import { ServiceOverviewHeader } from "./ServiceOverviewHeader";
import { ServiceOverviewKpis } from "./ServiceOverviewKpis";
import { AttacksByServiceDonut } from "./AttacksByServiceDonut";
import { AttackTrendByServiceChart } from "./AttackTrendByServiceChart";
import { ServicesDetailTable } from "./ServicesDetailTable";
import { ServiceHeatmapCard } from "./ServiceHeatmapCard";
import { TopTargetedServicesRanked } from "./TopTargetedServicesRanked";
import { ServiceInsightsCard } from "./ServiceInsightsCard";
import { ServiceOverviewBanner } from "./ServiceOverviewBanner";

export const ServiceOverviewView: React.FC = () => {
  const [timeRange, setTimeRange] = useState("24h");

  return (
    <div className="space-y-5">
      {/* Header with Title, Subtitle, and Time Range Controls */}
      <ServiceOverviewHeader timeRange={timeRange} onTimeRangeChange={setTimeRange} />

      {/* Row 1: KPI Metrics Band (4 Cards with Round Icon Badges) */}
      <ServiceOverviewKpis />

      {/* Row 2: 3 Analytics Cards (Attacks by Service Donut, 7d Trend, Services Detail) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch">
        <AttacksByServiceDonut />
        <AttackTrendByServiceChart />
        <ServicesDetailTable />
      </div>

      {/* Row 3: 3 Analytics Cards (Service Heatmap, Top Targeted Services, Service Insights) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch">
        <ServiceHeatmapCard />
        <TopTargetedServicesRanked />
        <ServiceInsightsCard />
      </div>

      {/* Row 4: Callout Banner */}
      <ServiceOverviewBanner />
    </div>
  );
};
