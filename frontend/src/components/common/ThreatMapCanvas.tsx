"use client";

import React, { useState } from "react";
import { ShieldCheck } from "lucide-react";
import { TelemetrySnapshot } from "@/lib/telemetryStore";
import { WORLD_DOT_MATRIX_PATH, WORLD_MAP_HEIGHT, WORLD_MAP_WIDTH } from "@/data/worldMapDots";
import {
  HONEYPOT_SENSOR_LOCATIONS,
  buildCurvedArcPath,
  getBusiestServices,
  getOriginGeo,
  getSensorGeo,
  matchesProtocolFilter,
} from "@/lib/geoCoords";

interface ThreatMapCanvasProps {
  snapshot: TelemetrySnapshot | null;
  hitCount: number;
  zoomLevel?: number;
  activeProtocolFilter?: string | null;
  containerHeightClass?: string;
  compact?: boolean;
}

export const ThreatMapCanvas: React.FC<ThreatMapCanvasProps> = ({
  snapshot,
  hitCount,
  zoomLevel = 1,
  activeProtocolFilter = null,
  containerHeightClass = "min-h-[370px] sm:min-h-[410px]",
  compact = false,
}) => {
  const [hoveredSensorId, setHoveredSensorId] = useState<string | null>(null);

  const nodeStats = snapshot?.nodeStats || {};
  const sensorList = Object.values(HONEYPOT_SENSOR_LOCATIONS);
  const reportingSensorsCount = Object.keys(nodeStats).length || sensorList.length;

  const recentAlerts = (snapshot?.recentAlerts || []).filter((attack) =>
    matchesProtocolFilter(attack, activeProtocolFilter)
  );

  // Build dynamic arcs from recent live attacks (up to 10 most recent)
  const liveArcs = recentAlerts.slice(0, 10).map((attack, idx) => {
    const origin = getOriginGeo(attack.country);
    const target = getSensorGeo(attack.targetNode);
    const pathD = buildCurvedArcPath(origin.x, origin.y, target.x, target.y);
    return {
      id: attack.id,
      attack,
      origin,
      target,
      pathD,
      durationSec: 2.1 + (idx % 4) * 0.45,
      delaySec: (idx % 5) * 0.3,
    };
  });

  // Track active origin hotspots from recent alerts
  const originHitsMap = new Map<string, { x: number; y: number; label: string; count: number }>();
  recentAlerts.forEach((attack) => {
    const geo = getOriginGeo(attack.country);
    const existing = originHitsMap.get(attack.country);
    if (existing) {
      existing.count += 1;
    } else {
      originHitsMap.set(attack.country, {
        x: geo.x,
        y: geo.y,
        label: attack.country,
        count: 1,
      });
    }
  });
  const activeOrigins = Array.from(originHitsMap.values());

  const busiestServices = getBusiestServices(snapshot?.serviceHits);
  const latestAlert = recentAlerts[0] || snapshot?.recentAlerts?.[0] || null;
  const latestSensor = latestAlert ? getSensorGeo(latestAlert.targetNode) : null;

  const hoveredNode = hoveredSensorId ? sensorList.find((s) => s.nodeId === hoveredSensorId) : null;
  const hoveredNodeStats = hoveredNode ? nodeStats[hoveredNode.nodeId] : null;

  return (
    <div
      className={`relative w-full rounded-lg border border-zinc-800/80 bg-[#0b0d12] overflow-hidden select-none flex flex-col justify-between ${containerHeightClass}`}
    >
      {/* Subtle radial edge vignette matching threat.gg dark theater feel */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, rgba(255,255,255,0.015) 0%, rgba(7,9,13,0.75) 100%)",
        }}
      />

      {/* Top-Left HUD: Attacks in the last minute */}
      <div
        className={`absolute z-20 pointer-events-none ${
          compact ? "top-3 left-3.5" : "top-4 left-4 sm:top-5 sm:left-5"
        }`}
      >
        <div
          className={`font-medium text-zinc-400 tracking-wide ${
            compact ? "text-[10px] sm:text-[11px]" : "text-[11px] sm:text-xs"
          }`}
        >
          Attacks in the last minute
        </div>
        <div
          className={`mt-0.5 font-extrabold text-white tracking-tight font-mono leading-none ${
            compact ? "text-2xl sm:text-3xl" : "text-3xl sm:text-4xl"
          }`}
        >
          {hitCount.toLocaleString()}
        </div>
      </div>

      {/* Top-Right HUD: Live & Sensors Reporting Pill */}
      <div
        className={`absolute z-20 ${compact ? "top-3 right-3.5" : "top-4 right-4 sm:top-5 sm:right-5"}`}
      >
        <div
          className={`inline-flex items-center gap-2 rounded-full border border-zinc-800/90 bg-[#12151d]/90 shadow-lg backdrop-blur-md ${
            compact
              ? "px-2.5 py-1 text-[10px] sm:text-[11px]"
              : "px-3 py-1.5 text-[11px] sm:text-xs"
          }`}
        >
          <span className="relative flex h-2 w-2">
            <span
              className={`absolute inline-flex h-full w-full rounded-full opacity-75 ${
                hitCount > 0 ? "bg-sky-400 animate-ping" : "bg-sky-500/60"
              }`}
            />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-400" />
          </span>
          <span className="font-semibold text-sky-400">Live</span>
          <span className="text-zinc-300 font-medium">
            {reportingSensorsCount} sensors reporting
          </span>
        </div>
      </div>

      {/* Main Dotted World Map SVG */}
      <div
        className={`relative flex-1 w-full flex items-center justify-center px-2 ${
          compact ? "pt-9 pb-14 sm:pt-8 sm:pb-12" : "pt-10 pb-14 sm:pt-8 sm:pb-10"
        }`}
      >
        <svg
          viewBox={`0 0 ${WORLD_MAP_WIDTH} ${WORLD_MAP_HEIGHT}`}
          className={`w-full h-auto transition-transform duration-300 ease-out overflow-visible ${
            compact ? "max-h-[250px]" : "max-h-[380px]"
          }`}
          style={{ transform: `scale(${zoomLevel})` }}
        >
          <defs>
            {/* Cyan/Sky Blue Thermal Bloom */}
            <radialGradient id="threatBlueBloom" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.85" />
              <stop offset="35%" stopColor="#0284c7" stopOpacity="0.45" />
              <stop offset="70%" stopColor="#0369a1" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#0c4a6e" stopOpacity="0" />
            </radialGradient>

            {/* Softer Origin Bloom */}
            <radialGradient id="threatOriginBloom" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.7" />
              <stop offset="45%" stopColor="#0284c7" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#075985" stopOpacity="0" />
            </radialGradient>

            {/* Comet Particle Glow */}
            <filter id="particleGlow" x="-100%" y="-100%" width="300%" height="300%">
              <feGaussianBlur stdDeviation="1.8" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* 1. Dot-Matrix World Landmasses */}
          <path d={WORLD_DOT_MATRIX_PATH} fill="#2d333f" />

          {/* 2. Blue Heat Blooms over Active Attack Origins */}
          {activeOrigins.map((orig) => {
            const r = Math.min(48, 22 + orig.count * 5);
            return (
              <circle
                key={`bloom-orig-${orig.label}`}
                cx={orig.x}
                cy={orig.y}
                r={r}
                fill="url(#threatOriginBloom)"
                className="transition-all duration-500"
              />
            );
          })}

          {/* 3. Blue Heat Blooms over Active Target Sensors */}
          {sensorList.map((sensor) => {
            const stats = nodeStats[sensor.nodeId];
            const hits = stats?.eventsCount || 0;
            if (hits === 0) return null;
            const r = Math.min(58, 26 + hits * 4.5);
            return (
              <circle
                key={`bloom-sensor-${sensor.nodeId}`}
                cx={sensor.x}
                cy={sensor.y}
                r={r}
                fill="url(#threatBlueBloom)"
                className="transition-all duration-500"
              />
            );
          })}

          {/* 4. Attack Origin Rings (when attacks active) */}
          {activeOrigins.map((orig) => (
            <g key={`orig-pin-${orig.label}`}>
              <circle
                cx={orig.x}
                cy={orig.y}
                r={4.5}
                fill="none"
                stroke="#38bdf8"
                strokeWidth="1.2"
                strokeOpacity="0.75"
              />
              <circle cx={orig.x} cy={orig.y} r={1.8} fill="#bae6fd" />
            </g>
          ))}

          {/* 5. Curved Live Trajectory Arcs + Moving Comet Particles */}
          {liveArcs.map((arc) => (
            <g key={`arc-${arc.id}`}>
              {/* Soft outer arc trail */}
              <path
                d={arc.pathD}
                fill="none"
                stroke="#0ea5e9"
                strokeWidth="2.2"
                strokeOpacity="0.24"
                strokeLinecap="round"
              />
              {/* Crisp core trajectory line */}
              <path
                d={arc.pathD}
                fill="none"
                stroke="#38bdf8"
                strokeWidth="1.15"
                strokeOpacity="0.75"
                strokeLinecap="round"
              />
              {/* Moving bright particle along arc */}
              <circle r="2.4" fill="#e0f2fe" filter="url(#particleGlow)">
                <animateMotion
                  dur={`${arc.durationSec}s`}
                  begin={`${arc.delaySec}s`}
                  repeatCount="indefinite"
                  path={arc.pathD}
                />
              </circle>
            </g>
          ))}

          {/* 6. Target Honeypot Sensor Pins & City Labels */}
          {sensorList.map((sensor) => {
            const stats = nodeStats[sensor.nodeId];
            const hits = stats?.eventsCount || 0;
            const isActive = hits > 0;
            const isHovered = hoveredSensorId === sensor.nodeId;

            const labelDx =
              sensor.labelAlign === "left" ? -10 : sensor.labelAlign === "right" ? 10 : 0;
            const labelDy = sensor.labelAlign === "bottom" ? 16 : 3;
            const textAnchor =
              sensor.labelAlign === "left"
                ? "end"
                : sensor.labelAlign === "right"
                  ? "start"
                  : "middle";

            return (
              <g
                key={sensor.nodeId}
                onMouseEnter={() => setHoveredSensorId(sensor.nodeId)}
                onMouseLeave={() => setHoveredSensorId(null)}
                className="cursor-pointer"
              >
                {/* Pulsing outer ring when active */}
                {isActive && (
                  <circle
                    cx={sensor.x}
                    cy={sensor.y}
                    r={isHovered ? 11 : 8}
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="1.2"
                    strokeOpacity="0.75"
                    className="transition-all duration-200"
                  />
                )}

                {/* Sensor ring */}
                <circle
                  cx={sensor.x}
                  cy={sensor.y}
                  r={isActive ? 4.8 : 4}
                  fill={isActive ? "#0ea5e9" : "#181c26"}
                  fillOpacity={isActive ? 0.25 : 0.8}
                  stroke={isActive ? "#7dd3fc" : isHovered ? "#94a3b8" : "#475569"}
                  strokeWidth={isHovered ? "1.6" : "1.2"}
                />

                {/* Core dot */}
                <circle
                  cx={sensor.x}
                  cy={sensor.y}
                  r={isActive ? 2.4 : 1.7}
                  fill={isActive ? "#e0f2fe" : "#64748b"}
                />

                {/* City / Sensor label matching threat.gg typography */}
                <text
                  x={sensor.x + labelDx}
                  y={sensor.y + labelDy}
                  textAnchor={textAnchor}
                  fill={isActive ? "#e2e8f0" : isHovered ? "#cbd5e1" : "#64748b"}
                  fontSize="9.5"
                  fontWeight={isActive ? "500" : "400"}
                  style={{
                    textShadow: "0 1px 4px rgba(0,0,0,0.9)",
                  }}
                >
                  {sensor.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Hover Tooltip on Top Center-Right */}
      {hoveredNode && (
        <div className="hidden sm:block absolute top-14 right-5 z-30 rounded-lg border border-zinc-700/80 bg-[#12151e]/95 px-3 py-2 text-xs shadow-xl backdrop-blur-md">
          <div className="flex items-center gap-1.5 font-semibold text-white">
            <ShieldCheck className="h-3.5 w-3.5 text-sky-400" />
            <span>{hoveredNode.label}</span>
            <span className="text-[10px] font-mono text-zinc-400">({hoveredNode.nodeId})</span>
          </div>
          <div className="mt-1 flex items-center gap-3 font-mono text-[11px]">
            <span className="text-zinc-400">
              Service: <span className="text-zinc-200">{hoveredNode.service}</span>
            </span>
            <span className="text-sky-400 font-semibold">
              {hoveredNodeStats?.eventsCount || 0} hits
            </span>
          </div>
        </div>
      )}

      {/* Bottom-Left HUD: Busiest right now & Latest catch */}
      <div
        className={`absolute z-20 pointer-events-none max-w-[92%] ${
          compact ? "bottom-2.5 left-3.5" : "bottom-3.5 left-4 sm:bottom-4.5 sm:left-5"
        }`}
      >
        {/* Busiest right now */}
        <div>
          <div className={`font-medium text-zinc-400 ${compact ? "text-[10px]" : "text-[11px]"}`}>
            Busiest right now
          </div>
          <div
            className={`mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-0.5 ${
              compact ? "text-[11px]" : "text-xs"
            }`}
          >
            {busiestServices.map((svc) => (
              <div key={svc.name} className="inline-flex items-center gap-1.5">
                <span
                  className="h-2 w-2 rounded-full shrink-0"
                  style={{ backgroundColor: svc.color }}
                />
                <span className="font-semibold text-white">{svc.name}</span>
                <span className="font-mono text-zinc-400">{svc.count}/min</span>
              </div>
            ))}
          </div>
        </div>

        {/* Latest catch */}
        <div className={compact ? "mt-1.5" : "mt-2.5"}>
          <div className={`font-medium text-zinc-400 ${compact ? "text-[10px]" : "text-[11px]"}`}>
            Latest catch
          </div>
          <div
            className={`mt-0.5 text-zinc-300 truncate ${
              compact ? "text-[11px]" : "text-xs sm:text-[13px]"
            }`}
          >
            {latestAlert && latestSensor ? (
              <>
                <span className="font-semibold text-white">{latestAlert.service}</span>
                {" from "}
                <span className="font-semibold text-white">{latestAlert.country}</span>
                {", caught in "}
                <span className="font-semibold text-white">{latestSensor.label}</span>
              </>
            ) : (
              <span className="text-zinc-500 font-mono text-[10.5px]">
                Awaiting live attack telemetry from honeypot sensors...
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
