"use client";

import React, { useState } from "react";
import { Check, ChevronDown } from "lucide-react";

interface SettingsState {
  workspaceName: string;
  environment: string;
  timezone: string;
  dashboardRange: string;
  interactionLevel: string;
  eventRetention: string;
  monitoredServices: string[];
  capturePayloads: boolean;
  allowOutbound: boolean;
  notificationEmail: string;
  minAlertSeverity: string;
  realtimeAlerts: boolean;
  dailyDigest: boolean;
  requireMfa: boolean;
}

const INITIAL_SETTINGS: SettingsState = {
  workspaceName: "Global Honeypot Network",
  environment: "Production",
  timezone: "UTC - Coordinated Universal Time",
  dashboardRange: "Last 24 hours",
  interactionLevel: "Low interaction",
  eventRetention: "30 days",
  monitoredServices: [
    "SSH · 22",
    "HTTP · 80",
    "HTTPS · 443",
    "RDP · 3389",
    "FTP · 21",
    "Telnet · 23",
  ],
  capturePayloads: true,
  allowOutbound: false,
  notificationEmail: "soc@honeypot.network",
  minAlertSeverity: "High & critical",
  realtimeAlerts: true,
  dailyDigest: false,
  requireMfa: true,
};

const AVAILABLE_SERVICES = [
  "SSH · 22",
  "HTTP · 80",
  "HTTPS · 443",
  "RDP · 3389",
  "FTP · 21",
  "Telnet · 23",
];

const SIDEBAR_SECTIONS = [
  { id: "general", label: "General" },
  { id: "sensors", label: "Sensors & collection" },
  { id: "notifications", label: "Notifications" },
  { id: "access", label: "Access & security" },
];

export const SettingsView: React.FC = () => {
  const [savedSettings, setSavedSettings] = useState<SettingsState>(INITIAL_SETTINGS);
  const [draft, setDraft] = useState<SettingsState>(INITIAL_SETTINGS);
  const [activeSection, setActiveSection] = useState<string>("general");
  const [showApiKeys, setShowApiKeys] = useState(false);

  const isDirty = JSON.stringify(draft) !== JSON.stringify(savedSettings);

  const updateField = <K extends keyof SettingsState>(key: K, value: SettingsState[K]) => {
    setDraft((prev) => ({ ...prev, [key]: value }));
  };

  const toggleService = (serviceLabel: string) => {
    setDraft((prev) => {
      const exists = prev.monitoredServices.includes(serviceLabel);
      return {
        ...prev,
        monitoredServices: exists
          ? prev.monitoredServices.filter((s) => s !== serviceLabel)
          : [...prev.monitoredServices, serviceLabel],
      };
    });
  };

  const handleSave = () => {
    setSavedSettings(draft);
  };

  const handleDiscard = () => {
    setDraft(savedSettings);
  };

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const el = document.getElementById(`settings-${sectionId}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const renderToggle = (checked: boolean, onToggle: () => void, label: string) => (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={onToggle}
      className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full transition-colors duration-200 ease-in-out ${
        checked ? "bg-sky-500" : "bg-zinc-700"
      }`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition duration-200 ease-in-out mt-0.5 ml-0.5 ${
          checked ? "translate-x-4" : "translate-x-0"
        }`}
      />
    </button>
  );

  return (
    <div className="space-y-6">
      {/* Top Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">Settings</h1>
          <p className="mt-1 text-xs sm:text-sm text-zinc-400">
            Manage your workspace, sensor policies, and security preferences.
          </p>
        </div>

        <div className="flex items-center gap-3.5 shrink-0">
          <span
            className={`text-xs font-medium ${isDirty ? "text-amber-400" : "text-emerald-400"}`}
          >
            {isDirty ? "Unsaved changes" : "All changes saved"}
          </span>
          <button
            type="button"
            onClick={handleSave}
            className="px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold shadow-sm transition-colors cursor-pointer active:scale-[0.99]"
          >
            Save changes
          </button>
        </div>
      </div>

      {/* Main 2-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Sticky Sidebar */}
        <aside className="lg:col-span-3 space-y-5 lg:sticky lg:top-24">
          <div className="space-y-1.5">
            <div className="px-3 pb-1 text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
              Workspace Settings
            </div>
            <nav className="space-y-1">
              {SIDEBAR_SECTIONS.map((sec) => {
                const isActive = activeSection === sec.id;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => scrollToSection(sec.id)}
                    className={`w-full text-left px-3.5 py-2 rounded-lg text-xs transition-colors cursor-pointer ${
                      isActive
                        ? "bg-sky-500/15 text-sky-400 font-semibold border border-sky-500/25"
                        : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/60 border border-transparent"
                    }`}
                  >
                    {sec.label}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Current Environment Status Card */}
          <div className="rounded-xl border border-zinc-800/80 bg-[#0e1320] p-4 space-y-2.5 shadow-sm">
            <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
              Current Environment
            </div>
            <div className="text-sm font-bold text-white">{draft.environment}</div>
            <div className="flex items-center gap-1.5 text-xs font-medium text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Network operational</span>
            </div>
            <p className="text-[11px] text-zinc-400 leading-relaxed">
              Workspace defaults apply to all new sensors. Existing sensor overrides are preserved.
            </p>
            <div className="pt-1 text-[10.5px] font-mono text-zinc-500">Configuration v2.4.2</div>
          </div>
        </aside>

        {/* Right Content Column */}
        <div className="lg:col-span-9 space-y-6">
          {/* Card 1: Workspace defaults */}
          <section
            id="settings-general"
            className="rounded-xl border border-zinc-800/80 bg-[#0e1320] p-5 sm:p-6 shadow-sm space-y-5 scroll-mt-24"
          >
            <div className="border-b border-zinc-800/70 pb-3.5">
              <h2 className="text-sm font-semibold text-white tracking-tight">
                Workspace defaults
              </h2>
              <p className="mt-0.5 text-xs text-zinc-400">
                Set the identity and display preferences for your network.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              {/* Workspace name */}
              <div>
                <label className="block text-zinc-300 font-medium mb-1.5">Workspace name</label>
                <input
                  type="text"
                  value={draft.workspaceName}
                  onChange={(e) => updateField("workspaceName", e.target.value)}
                  className="w-full rounded-lg border border-zinc-700/80 bg-[#090d16] px-3.5 py-2 text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-sky-500 transition-colors"
                />
              </div>

              {/* Environment */}
              <div>
                <label className="block text-zinc-300 font-medium mb-1.5">Environment</label>
                <div className="relative">
                  <select
                    value={draft.environment}
                    onChange={(e) => updateField("environment", e.target.value)}
                    className="w-full appearance-none rounded-lg border border-zinc-700/80 bg-[#090d16] px-3.5 py-2 pr-8 text-zinc-100 focus:outline-none focus:border-sky-500 cursor-pointer transition-colors"
                  >
                    <option value="Production">Production</option>
                    <option value="Staging">Staging</option>
                    <option value="Development">Development</option>
                  </select>
                  <ChevronDown className="h-3.5 w-3.5 text-zinc-400 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              {/* Timezone */}
              <div>
                <label className="block text-zinc-300 font-medium mb-1.5">Timezone</label>
                <div className="relative">
                  <select
                    value={draft.timezone}
                    onChange={(e) => updateField("timezone", e.target.value)}
                    className="w-full appearance-none rounded-lg border border-zinc-700/80 bg-[#090d16] px-3.5 py-2 pr-8 text-zinc-100 focus:outline-none focus:border-sky-500 cursor-pointer transition-colors"
                  >
                    <option value="UTC - Coordinated Universal Time">
                      UTC - Coordinated Universal Time
                    </option>
                    <option value="Asia/Jakarta (UTC+07:00)">Asia/Jakarta (UTC+07:00)</option>
                    <option value="Europe/London (UTC+00:00)">Europe/London (UTC+00:00)</option>
                    <option value="America/New_York (UTC-05:00)">
                      America/New_York (UTC-05:00)
                    </option>
                  </select>
                  <ChevronDown className="h-3.5 w-3.5 text-zinc-400 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              {/* Default dashboard range */}
              <div>
                <label className="block text-zinc-300 font-medium mb-1.5">
                  Default dashboard range
                </label>
                <div className="relative">
                  <select
                    value={draft.dashboardRange}
                    onChange={(e) => updateField("dashboardRange", e.target.value)}
                    className="w-full appearance-none rounded-lg border border-zinc-700/80 bg-[#090d16] px-3.5 py-2 pr-8 text-zinc-100 focus:outline-none focus:border-sky-500 cursor-pointer transition-colors"
                  >
                    <option value="Last 24 hours">Last 24 hours</option>
                    <option value="Last 7 days">Last 7 days</option>
                    <option value="Last 30 days">Last 30 days</option>
                  </select>
                  <ChevronDown className="h-3.5 w-3.5 text-zinc-400 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
                </div>
              </div>
            </div>

            <p className="text-[11px] text-zinc-500">
              All timestamps in dashboards and exported reports follow this timezone.
            </p>
          </section>

          {/* Card 2: Sensors & collection */}
          <section
            id="settings-sensors"
            className="rounded-xl border border-zinc-800/80 bg-[#0e1320] p-5 sm:p-6 shadow-sm space-y-5 scroll-mt-24"
          >
            <div className="border-b border-zinc-800/70 pb-3.5">
              <h2 className="text-sm font-semibold text-white tracking-tight">
                Sensors & collection
              </h2>
              <p className="mt-0.5 text-xs text-zinc-400">
                Define safe defaults for newly deployed honeypots across your honeynet.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              {/* Default interaction level */}
              <div>
                <label className="block text-zinc-300 font-medium mb-1.5">
                  Default interaction level
                </label>
                <div className="relative">
                  <select
                    value={draft.interactionLevel}
                    onChange={(e) => updateField("interactionLevel", e.target.value)}
                    className="w-full appearance-none rounded-lg border border-zinc-700/80 bg-[#090d16] px-3.5 py-2 pr-8 text-zinc-100 focus:outline-none focus:border-sky-500 cursor-pointer transition-colors"
                  >
                    <option value="Low interaction">Low interaction</option>
                    <option value="Medium interaction">Medium interaction</option>
                    <option value="High interaction">High interaction</option>
                  </select>
                  <ChevronDown className="h-3.5 w-3.5 text-zinc-400 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              {/* Event retention */}
              <div>
                <label className="block text-zinc-300 font-medium mb-1.5">Event retention</label>
                <div className="relative">
                  <select
                    value={draft.eventRetention}
                    onChange={(e) => updateField("eventRetention", e.target.value)}
                    className="w-full appearance-none rounded-lg border border-zinc-700/80 bg-[#090d16] px-3.5 py-2 pr-8 text-zinc-100 focus:outline-none focus:border-sky-500 cursor-pointer transition-colors"
                  >
                    <option value="30 days">30 days</option>
                    <option value="90 days">90 days</option>
                    <option value="6 months">6 months</option>
                    <option value="1 year">1 year</option>
                  </select>
                  <ChevronDown className="h-3.5 w-3.5 text-zinc-400 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
                </div>
              </div>
            </div>

            {/* Default monitored services */}
            <div>
              <div className="text-xs font-medium text-zinc-300 mb-2">
                Default monitored services
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {AVAILABLE_SERVICES.map((svc) => {
                  const selected = draft.monitoredServices.includes(svc);
                  return (
                    <button
                      key={svc}
                      type="button"
                      onClick={() => toggleService(svc)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono font-medium border transition-colors cursor-pointer ${
                        selected
                          ? "bg-sky-500/15 text-sky-300 border-sky-500/35"
                          : "bg-zinc-900/70 text-zinc-400 border-zinc-800 hover:text-zinc-200 hover:border-zinc-700"
                      }`}
                    >
                      {selected && <Check className="h-3 w-3 text-sky-400" />}
                      <span>{svc}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Toggles */}
            <div className="space-y-4 pt-2 border-t border-zinc-800/60">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-semibold text-white">Capture attack payloads</div>
                  <p className="text-[11px] text-zinc-400 mt-0.5">
                    Store request payloads for investigation. Retention policy applies.
                  </p>
                </div>
                {renderToggle(
                  draft.capturePayloads,
                  () => updateField("capturePayloads", !draft.capturePayloads),
                  "Capture attack payloads"
                )}
              </div>

              <div className="flex items-center justify-between gap-4 pt-3 border-t border-zinc-800/50">
                <div>
                  <div className="text-xs font-semibold text-white">Allow outbound connections</div>
                  <p className="text-[11px] text-zinc-400 mt-0.5">
                    Keep disabled to prevent compromised sensors from reaching external hosts.
                  </p>
                </div>
                {renderToggle(
                  draft.allowOutbound,
                  () => updateField("allowOutbound", !draft.allowOutbound),
                  "Allow outbound connections"
                )}
              </div>
            </div>

            {/* Isolation Status Banner */}
            <div
              className={`rounded-lg border px-3.5 py-2.5 text-xs ${
                draft.allowOutbound
                  ? "border-amber-500/30 bg-amber-500/10 text-amber-300"
                  : "border-emerald-500/25 bg-emerald-500/10 text-emerald-300"
              }`}
            >
              {draft.allowOutbound
                ? "Outbound egress enabled · Ensure firewall rules restrict lateral sensor traffic."
                : "Isolation enforced · Sensors remain segmented from production infrastructure."}
            </div>
          </section>

          {/* Card 3: Notifications */}
          <section
            id="settings-notifications"
            className="rounded-xl border border-zinc-800/80 bg-[#0e1320] p-5 sm:p-6 shadow-sm space-y-5 scroll-mt-24"
          >
            <div className="border-b border-zinc-800/70 pb-3.5">
              <h2 className="text-sm font-semibold text-white tracking-tight">Notifications</h2>
              <p className="mt-0.5 text-xs text-zinc-400">
                Choose where alerts are delivered and which events need your attention.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block text-zinc-300 font-medium mb-1.5">Notification email</label>
                <input
                  type="email"
                  value={draft.notificationEmail}
                  onChange={(e) => updateField("notificationEmail", e.target.value)}
                  className="w-full rounded-lg border border-zinc-700/80 bg-[#090d16] px-3.5 py-2 text-zinc-100 placeholder-zinc-500 font-mono focus:outline-none focus:border-sky-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-zinc-300 font-medium mb-1.5">
                  Minimum alert severity
                </label>
                <div className="relative">
                  <select
                    value={draft.minAlertSeverity}
                    onChange={(e) => updateField("minAlertSeverity", e.target.value)}
                    className="w-full appearance-none rounded-lg border border-zinc-700/80 bg-[#090d16] px-3.5 py-2 pr-8 text-zinc-100 focus:outline-none focus:border-sky-500 cursor-pointer transition-colors"
                  >
                    <option value="High & critical">High & critical</option>
                    <option value="Critical only">Critical only</option>
                    <option value="Medium & above">Medium & above</option>
                    <option value="All severities">All severities</option>
                  </select>
                  <ChevronDown className="h-3.5 w-3.5 text-zinc-400 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-3 border-t border-zinc-800/60">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-semibold text-white">Real-time security alerts</div>
                  <p className="text-[11px] text-zinc-400 mt-0.5">
                    High-confidence threats and attack spikes.
                  </p>
                </div>
                {renderToggle(
                  draft.realtimeAlerts,
                  () => updateField("realtimeAlerts", !draft.realtimeAlerts),
                  "Real-time security alerts"
                )}
              </div>

              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-semibold text-white">Daily activity digest</div>
                  <p className="text-[11px] text-zinc-400 mt-0.5">
                    Network summary delivered at 08:00 UTC.
                  </p>
                </div>
                {renderToggle(
                  draft.dailyDigest,
                  () => updateField("dailyDigest", !draft.dailyDigest),
                  "Daily activity digest"
                )}
              </div>
            </div>
          </section>

          {/* Card 4: Access & security */}
          <section
            id="settings-access"
            className="rounded-xl border border-zinc-800/80 bg-[#0e1320] p-5 sm:p-6 shadow-sm space-y-5 scroll-mt-24"
          >
            <div className="border-b border-zinc-800/70 pb-3.5">
              <h2 className="text-sm font-semibold text-white tracking-tight">Access & security</h2>
              <p className="mt-0.5 text-xs text-zinc-400">
                Protect administrator access and manage credentials for your network.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-semibold text-white">
                    Require multi-factor authentication
                  </div>
                  <p className="text-[11px] text-zinc-400 mt-0.5">
                    All workspace administrators must verify their identity when signing in.
                  </p>
                </div>
                {renderToggle(
                  draft.requireMfa,
                  () => updateField("requireMfa", !draft.requireMfa),
                  "Require multi-factor authentication"
                )}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-zinc-800/50">
                <div>
                  <div className="text-xs font-semibold text-white">API credentials</div>
                  <p className="text-[11px] text-zinc-400 mt-0.5">
                    Create, rotate, or revoke sensor and integration keys.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowApiKeys((prev) => !prev)}
                  className="px-3.5 py-1.5 rounded-lg border border-zinc-700/80 bg-zinc-900 hover:bg-zinc-800 text-xs font-medium text-zinc-200 hover:text-white transition-colors cursor-pointer shrink-0 self-start sm:self-auto"
                >
                  {showApiKeys ? "Hide API keys" : "Manage API keys"}
                </button>
              </div>

              {showApiKeys && (
                <div className="rounded-lg border border-zinc-800 bg-[#090d16] p-3.5 space-y-2 text-xs font-mono">
                  <div className="flex items-center justify-between text-zinc-400 text-[11px]">
                    <span>Active Sensor Ingestion Keys</span>
                    <span className="text-emerald-400">2 Active</span>
                  </div>
                  <div className="flex items-center justify-between py-1.5 border-t border-zinc-800/60">
                    <span className="text-zinc-200">ghn_live_sensor_01_9a4f****</span>
                    <span className="text-[10px] text-zinc-500">Created Oct 12, 2024</span>
                  </div>
                  <div className="flex items-center justify-between py-1.5 border-t border-zinc-800/60">
                    <span className="text-zinc-200">ghn_live_telemetry_api_4b8c****</span>
                    <span className="text-[10px] text-zinc-500">Created Oct 24, 2024</span>
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* Bottom Save / Discard Action Row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
            <span className="text-xs text-zinc-500">
              Changes apply to workspace defaults after saving.
            </span>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handleDiscard}
                className="px-4 py-2 rounded-lg border border-zinc-700/80 bg-zinc-900 hover:bg-zinc-800 text-xs font-medium text-zinc-200 transition-colors cursor-pointer"
              >
                Discard changes
              </button>
              <button
                type="button"
                onClick={handleSave}
                className="px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold shadow-sm transition-colors cursor-pointer active:scale-[0.99]"
              >
                Save changes
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Page-level Footer */}
      <footer className="pt-4 border-t border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-zinc-500 font-mono">
        <span>Global Honeypot Network / Settings</span>
        <span>All timestamps in UTC</span>
      </footer>
    </div>
  );
};
