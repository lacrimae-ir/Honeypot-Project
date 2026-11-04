import { AboutKpi, AboutChannel, AboutPillar } from "../types/about";

export const ABOUT_KPIS: AboutKpi[] = [
  {
    id: "total_attacks",
    label: "Total Attacks (24h)",
    value: "284,732",
    deltaPercent: 37,
    deltaDirection: "up",
    comparisonText: "vs. previous 24h",
    isThreatSpike: true,
  },
  {
    id: "unique_ips",
    label: "Unique IPs",
    value: "52,418",
    deltaPercent: 29,
    deltaDirection: "up",
    comparisonText: "vs. previous 24h",
    isThreatSpike: true,
  },
  {
    id: "countries",
    label: "Countries",
    value: "142",
    deltaPercent: 18,
    deltaDirection: "up",
    comparisonText: "vs. previous 24h",
    isThreatSpike: false,
  },
  {
    id: "targeted_services",
    label: "Targeted Services",
    value: "8",
    deltaPercent: 37,
    deltaDirection: "up",
    comparisonText: "vs. previous 24h",
    isThreatSpike: true,
  },
];

export const ABOUT_PILLARS: AboutPillar[] = [
  {
    title: "Provide real threat data",
    description: "Ground better decisions in real-world attack activity.",
    icon: "shield",
  },
  {
    title: "Enable research & innovation",
    description: "Make open data useful for discovery and stronger defenses.",
    icon: "lightbulb",
  },
  {
    title: "Support the cyber community",
    description: "Share knowledge with researchers and security teams.",
    icon: "users",
  },
  {
    title: "Build a safer digital world",
    description: "Help everyone contribute to a more resilient internet.",
    icon: "globe",
  },
];

export const ABOUT_CHANNELS: AboutChannel[] = [
  {
    name: "GitHub",
    note: "Open-source project",
    href: "https://github.com/lacrimae-ir/Honeypot-Project",
    icon: "github",
  },
  {
    name: "Documentation",
    note: "API & data access",
    href: "#docs",
    icon: "docs",
  },
  {
    name: "Email",
    note: "info@honeypot.org",
    href: "mailto:info@honeypot.org",
    icon: "email",
  },
];
