"use client";

import React from "react";
import { AboutHeader } from "./AboutHeader";
import { AboutMissionCard } from "./AboutMissionCard";
import { AboutKpiStats } from "./AboutKpiStats";
import { AboutGlobalNetwork } from "./AboutGlobalNetwork";
import { AboutWhyItMatters } from "./AboutWhyItMatters";
import { AboutCtaChannels } from "./AboutCtaChannels";
import { AboutFooter } from "./AboutFooter";

export const AboutView: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* 1. Page Title & Subtitle */}
      <AboutHeader />

      {/* 2. Mission Statement Hero Card */}
      <AboutMissionCard />

      {/* 3. 4-Column KPI Stats Band */}
      <AboutKpiStats />

      {/* 4. Global Network & Schematic Map */}
      <AboutGlobalNetwork />

      {/* 5. Why it matters & 4 Pillars */}
      <AboutWhyItMatters />

      {/* 6. Help make the internet safer & Channel links */}
      <AboutCtaChannels />

      {/* 7. Footer Sections */}
      <AboutFooter />
    </div>
  );
};
