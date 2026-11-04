export interface AboutKpi {
  id: string;
  label: string;
  value: string;
  deltaPercent: number;
  deltaDirection: "up" | "down";
  comparisonText: string;
  isThreatSpike: boolean; // true = up is red, false = green
}

export interface AboutChannel {
  name: string;
  note: string;
  href: string;
  icon: "github" | "docs" | "email";
}

export interface AboutPillar {
  title: string;
  description: string;
  icon: "shield" | "lightbulb" | "users" | "globe";
}
