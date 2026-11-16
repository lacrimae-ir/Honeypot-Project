"use client";

import React, { useState } from "react";
import { TenantDataUsageHeader } from "./TenantDataUsageHeader";
import { TenantKpis } from "./TenantKpis";
import { TenantServiceDonut } from "./TenantServiceDonut";
import { TenantTrendChart } from "./TenantTrendChart";
import { TenantTopServices } from "./TenantTopServices";
import { TenantDownloadRequests } from "./TenantDownloadRequests";
import { TenantDownloadBanner } from "./TenantDownloadBanner";
import { TenantRecentEvents } from "./TenantRecentEvents";
import { TenantHoneypotsTable } from "./TenantHoneypotsTable";

export const TenantDataUsageView: React.FC = () => {
  const [timeRange, setTimeRange] = useState("30d");

  return (
    <div className="space-y-6">
      {/* Row 1: Header matching theme and Gambar 2 formatting */}
      <TenantDataUsageHeader timeRange={timeRange} onTimeRangeChange={setTimeRange} />

      {/* Row 2: Top 4 Data & Quota KPI Metrics */}
      <TenantKpis />

      {/* Row 3: Service Contribution & Transfer Trends */}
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

      {/* Row 4: Data Download Requests & Submit Download Request CTA */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-8 flex flex-col h-full">
          <TenantDownloadRequests />
        </div>
        <div className="lg:col-span-4 flex flex-col h-full">
          <TenantDownloadBanner />
        </div>
      </div>

      {/* Row 5: Your Contributed Honeypots & Recent Events */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 flex flex-col h-full">
          <TenantHoneypotsTable />
        </div>
        <div className="lg:col-span-5 flex flex-col h-full">
          <TenantRecentEvents />
        </div>
      </div>
    </div>
  );
};
