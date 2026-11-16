"use client";

import React from "react";
import { AttackMapKpis } from "./AttackMapKpis";
import { GlobalLiveAttackMap } from "./GlobalLiveAttackMap";
import { LatestAttackEventsStream } from "./LatestAttackEventsStream";
import { AttackSourceByCountry } from "./AttackSourceByCountry";
import { TopTargetedServicesCard } from "./TopTargetedServicesCard";
import { AttackTrend7Days } from "./AttackTrend7Days";
import { GlobalThreatHeatmap } from "./GlobalThreatHeatmap";
import { AttackMapFooter } from "./AttackMapFooter";

export const AttackMapView: React.FC = () => {
  return (
    <div className="space-y-5">
      {/* Row 1: KPI Metrics Band (4 Cards with Round Icon Badges) */}
      <AttackMapKpis />

      {/* Row 2: Live Attack Map & Real-time Attack Events Stream */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-8 flex flex-col h-full">
          <GlobalLiveAttackMap />
        </div>
        <div className="lg:col-span-4 flex flex-col h-full">
          <LatestAttackEventsStream />
        </div>
      </div>

      {/* Row 3: 4 Analytics Cards (Source by Country, Top Services, 7d Trend, Heatmap) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
        <AttackSourceByCountry />
        <TopTargetedServicesCard />
        <AttackTrend7Days />
        <GlobalThreatHeatmap />
      </div>

      {/* Row 4: Dedicated Map Footer */}
      <AttackMapFooter />
    </div>
  );
};
