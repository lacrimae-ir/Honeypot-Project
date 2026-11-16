"use client";

import React, { useState } from "react";
import { TenantSettingsHeader } from "./TenantSettingsHeader";
import { GeneralInfoCard } from "./GeneralInfoCard";
import { SecuritySettingsCard } from "./SecuritySettingsCard";
import { NotificationSettingsCard } from "./NotificationSettingsCard";
import { HoneypotConfigCard } from "./HoneypotConfigCard";
import { DataStorageCard } from "./DataStorageCard";
import { IntegrationsCard } from "./IntegrationsCard";

export const TenantSettingsView: React.FC = () => {
  const [activeSubTab, setActiveSubTab] = useState("general");

  return (
    <div className="space-y-6">
      {/* Settings Header with Title, Metadata Pill & Sub-Tabs */}
      <TenantSettingsHeader activeSubTab={activeSubTab} onSubTabChange={setActiveSubTab} />

      {/* Settings Grid: Row 1 (General Info, Security, Notifications) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
        <div className="flex flex-col h-full">
          <GeneralInfoCard />
        </div>
        <div className="flex flex-col h-full">
          <SecuritySettingsCard />
        </div>
        <div className="flex flex-col h-full md:col-span-2 lg:col-span-1">
          <NotificationSettingsCard />
        </div>
      </div>

      {/* Settings Grid: Row 2 (Honeypot Config, Data & Storage, Integrations) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
        <div className="flex flex-col h-full">
          <HoneypotConfigCard />
        </div>
        <div className="flex flex-col h-full">
          <DataStorageCard />
        </div>
        <div className="flex flex-col h-full md:col-span-2 lg:col-span-1">
          <IntegrationsCard />
        </div>
      </div>
    </div>
  );
};
