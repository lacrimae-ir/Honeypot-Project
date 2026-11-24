"use client";

import React, { useState } from "react";
import { ThreatIntelHeader } from "./ThreatIntelHeader";
import { ThreatIntelKpis } from "./ThreatIntelKpis";
import { ThreatActorLandscape } from "./ThreatActorLandscape";
import { LatestThreatIntel } from "./LatestThreatIntel";
import { AttackTimelineChart } from "./AttackTimelineChart";
import { IntelligenceHighlights } from "./IntelligenceHighlights";
import { ThreatActorsTable } from "./ThreatActorsTable";
import { TtpsTechniquesTable } from "./TtpsTechniquesTable";
import { MalwareFamiliesCard } from "./MalwareFamiliesCard";
import { IocTableCard } from "./IocTableCard";
import { ThreatIntelKpi } from "../../types/threatIntelligence";
import { useTelemetry } from "@/context/TelemetryContext";

export const ThreatIntelligenceView: React.FC = () => {
  const [timeRange, setTimeRange] = useState("24h");
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState("Live Ready");
  const { snapshot, hitCount } = useTelemetry();

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      setLastUpdated(
        new Date().toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        }) +
          " · " +
          new Date().toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
            timeZone: "UTC",
            hour12: false,
          }) +
          " UTC"
      );
    }, 600);
  };

  const handleTimeRangeChange = (range: string) => {
    setTimeRange(range);
  };

  const intel = snapshot?.threatIntel;
  const activeActors = intel?.activeActorsCount ?? 0;
  const maliciousIps = snapshot?.uniqueIpsCount ?? 0;
  const malwareFamilies = intel?.malwareFamiliesCount ?? 0;
  const ttpsObserved = intel?.ttpsObservedCount ?? 0;

  const metrics: ThreatIntelKpi[] = [
    {
      id: "threat_actors",
      label: "Active Threat Actors",
      value: String(activeActors),
      changePercent: hitCount > 0 ? 8 : 0,
      changeDirection: "up",
      comparisonText: hitCount > 0 ? `+${activeActors} live clusters` : "vs. previous 24h",
      isNegativeSentiment: true,
    },
    {
      id: "malicious_ips",
      label: "Malicious IPs",
      value: maliciousIps.toLocaleString(),
      changePercent: hitCount > 0 ? 12 : 0,
      changeDirection: "up",
      comparisonText: hitCount > 0 ? `+${maliciousIps} unique attackers` : "vs. previous 24h",
      isNegativeSentiment: true,
    },
    {
      id: "malware_families",
      label: "Malware Families",
      value: String(malwareFamilies),
      changePercent: hitCount > 0 ? 18 : 0,
      changeDirection: hitCount > 0 ? "up" : "down",
      comparisonText: hitCount > 0 ? `+${malwareFamilies} payloads active` : "vs. previous 24h",
      isNegativeSentiment: false,
    },
    {
      id: "ttps_observed",
      label: "TTPs Observed",
      value: String(ttpsObserved),
      changePercent: hitCount > 0 ? 21 : 0,
      changeDirection: "up",
      comparisonText: hitCount > 0 ? `+${ttpsObserved} techniques logged` : "vs. previous 24h",
      isNegativeSentiment: true,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header with Title & Date range */}
      <ThreatIntelHeader
        timeRange={timeRange}
        onTimeRangeChange={handleTimeRangeChange}
        lastUpdated={snapshot?.lastHitTime ? `${snapshot.lastHitTime}` : lastUpdated}
        onRefresh={handleRefresh}
        isRefreshing={isRefreshing}
      />

      {/* Row 1: KPI Metrics Band (4 Columns in unified card) */}
      <ThreatIntelKpis metrics={metrics} />

      {/* Row 2: Threat Actor Landscape (World Map + Top 5 Countries) & Latest Threat Intelligence */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 flex flex-col h-full">
          <ThreatActorLandscape />
        </div>
        <div className="lg:col-span-5 flex flex-col h-full">
          <LatestThreatIntel />
        </div>
      </div>

      {/* Row 3: Attack Timeline Stacked Area Chart & Intelligence Highlights */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 flex flex-col h-full">
          <AttackTimelineChart />
        </div>
        <div className="lg:col-span-5 flex flex-col h-full">
          <IntelligenceHighlights />
        </div>
      </div>

      {/* Row 4: Analytical Triad (Top Threat Actors, TTPs & Techniques, Malware Families) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        <ThreatActorsTable />
        <TtpsTechniquesTable />
        <MalwareFamiliesCard />
      </div>

      {/* Row 5: Indicators of Compromise (IOCs) Table Card with CSV Export */}
      <IocTableCard />

      {/* Platform Metadata Footer */}
      <div className="pt-2 pb-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-zinc-500 border-t border-zinc-800/80">
        <span>Global Honeypot Network / Threat Intelligence</span>
        <span className="font-mono">All timestamps in UTC</span>
      </div>
    </div>
  );
};
