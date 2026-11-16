"use client";

import React, { useState } from "react";
import { TenantReportsHeader } from "./TenantReportsHeader";
import { TenantReportsKpis } from "./TenantReportsKpis";
import { TenantReportTrendsChart } from "./TenantReportTrendsChart";
import { TenantReportsByCategory } from "./TenantReportsByCategory";
import { TenantReportTypesCard } from "./TenantReportTypesCard";
import { TenantRecentReportsTable } from "./TenantRecentReportsTable";
import { TenantFeaturedReportCard } from "./TenantFeaturedReportCard";

export const TenantReportsView: React.FC = () => {
  const [timeRange, setTimeRange] = useState("30d");

  return (
    <div className="space-y-6">
      {/* Row 1: Header with Title, Tenant Badge, Date Range */}
      <TenantReportsHeader timeRange={timeRange} onTimeRangeChange={setTimeRange} />

      {/* Row 2: 4 Top KPI Metrics Band */}
      <TenantReportsKpis />

      {/* Row 3: Analytical Triad (Report Trends, Reports by Category Donut, Report Types Actions) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
        <div className="flex flex-col h-full">
          <TenantReportTrendsChart />
        </div>
        <div className="flex flex-col h-full">
          <TenantReportsByCategory />
        </div>
        <div className="flex flex-col h-full md:col-span-2 lg:col-span-1">
          <TenantReportTypesCard />
        </div>
      </div>

      {/* Row 4: Recent Reports Table & Featured Report Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 flex flex-col">
          <TenantRecentReportsTable />
        </div>
        <div className="lg:col-span-4 flex flex-col">
          <TenantFeaturedReportCard />
        </div>
      </div>
    </div>
  );
};
