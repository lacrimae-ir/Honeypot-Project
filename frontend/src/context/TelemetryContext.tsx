"use client";

import React, { createContext, useContext, useEffect, useState, useCallback, useRef } from "react";
import { TelemetryAttack, TelemetrySnapshot } from "@/lib/telemetryStore";

interface TelemetryContextType {
  snapshot: TelemetrySnapshot | null;
  hitCount: number;
  lastAttack: TelemetryAttack | null;
  latestAlertBadge: string | null;
  isStreaming: boolean;
  isLoading: boolean;
  triggerHit: (payload?: Partial<TelemetryAttack>) => Promise<TelemetryAttack | null>;
  triggerBurst: (count?: number) => Promise<void>;
  resetStore: () => Promise<void>;
  toggleStream: () => void;
  setStreaming: (active: boolean) => void;
  recordDownload: () => Promise<void>;
}

const TelemetryContext = createContext<TelemetryContextType | undefined>(undefined);

export const TelemetryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [snapshot, setSnapshot] = useState<TelemetrySnapshot | null>(null);
  const [hitCount, setHitCount] = useState<number>(0);
  const [lastAttack, setLastAttack] = useState<TelemetryAttack | null>(null);
  const [latestAlertBadge, setLatestAlertBadge] = useState<string | null>(null);
  const [isStreaming, setIsStreaming] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const isStreamingRef = useRef(isStreaming);
  useEffect(() => {
    isStreamingRef.current = isStreaming;
  }, [isStreaming]);

  // Fetch telemetry snapshot from API
  const fetchSnapshot = useCallback(async () => {
    try {
      const res = await fetch("/api/telemetry");
      if (!res.ok) return;
      const data = await res.json();
      if (data?.data) {
        setSnapshot(data.data);
        setHitCount(data.data.hitCount);
      }
    } catch {
      // Silently ignore network interruptions
    }
  }, []);

  // Trigger a single simulated attack hit
  const triggerHit = useCallback(
    async (payload?: Partial<TelemetryAttack>): Promise<TelemetryAttack | null> => {
      setIsLoading(true);
      try {
        const res = await fetch("/api/telemetry", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload || {}),
        });
        if (!res.ok) return null;
        const resJson = await res.json();
        if (resJson?.attack) {
          setLastAttack(resJson.attack);
          setLatestAlertBadge(resJson.attack.id);
          if (resJson.snapshot) {
            setSnapshot(resJson.snapshot);
            setHitCount(resJson.snapshot.hitCount);
          }
          // Flash banner clearance
          setTimeout(() => {
            setLatestAlertBadge((prev) => (prev === resJson.attack.id ? null : prev));
          }, 3500);
          return resJson.attack;
        }
        return null;
      } catch {
        return null;
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  // Trigger a burst of N attack hits
  const triggerBurst = useCallback(async (count = 10): Promise<void> => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/telemetry/simulate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ count }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data?.snapshot) {
          setSnapshot(data.snapshot);
          setHitCount(data.snapshot.hitCount);
          if (data.recentAdded && data.recentAdded.length > 0) {
            const latest = data.recentAdded[data.recentAdded.length - 1];
            setLastAttack(latest);
            setLatestAlertBadge(`Burst +${count} (${latest.id})`);
            setTimeout(() => setLatestAlertBadge(null), 3500);
          }
        }
      }
    } catch {
      // Ignore network errors
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Reset telemetry baseline
  const resetStore = useCallback(async (): Promise<void> => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/telemetry", { method: "DELETE" });
      if (res.ok) {
        const data = await res.json();
        if (data?.snapshot) {
          setSnapshot(data.snapshot);
          setHitCount(data.snapshot.hitCount);
          setLastAttack(null);
          setLatestAlertBadge(null);
        }
      }
    } catch {
      // Ignore
    } finally {
      setIsLoading(false);
    }
  }, []);

  const toggleStream = useCallback(() => {
    setIsStreaming((prev) => !prev);
  }, []);

  const recordDownload = useCallback(async (): Promise<void> => {
    try {
      const res = await fetch("/api/telemetry/download", { method: "POST" });
      if (res.ok) {
        const data = await res.json();
        if (data?.snapshot) {
          setSnapshot(data.snapshot);
        }
      }
    } catch {
      // Ignore network errors
    }
  }, []);

  // Mount effect: fetch initial snapshot & start polling interval
  useEffect(() => {
    let isCancelled = false;

    // Asynchronous initial fetch to avoid synchronous cascading renders
    const initTimer = setTimeout(async () => {
      try {
        const res = await fetch("/api/telemetry");
        if (!res.ok || isCancelled) return;
        const data = await res.json();
        if (data?.data && !isCancelled) {
          setSnapshot(data.data);
          setHitCount(data.data.hitCount);
        }
      } catch {
        // Silently ignore network interruptions
      }
    }, 0);

    const pollTimer = setInterval(() => {
      if (!isCancelled) {
        fetchSnapshot();
      }
    }, 1500);

    return () => {
      isCancelled = true;
      clearTimeout(initTimer);
      clearInterval(pollTimer);
    };
  }, [fetchSnapshot]);

  // Streaming effect: if streaming is active, hit attack every 1.2 seconds
  useEffect(() => {
    if (!isStreaming) return;

    const streamInterval = setInterval(() => {
      triggerHit();
    }, 1200);

    return () => clearInterval(streamInterval);
  }, [isStreaming, triggerHit]);

  return (
    <TelemetryContext.Provider
      value={{
        snapshot,
        hitCount,
        lastAttack,
        latestAlertBadge,
        isStreaming,
        isLoading,
        triggerHit,
        triggerBurst,
        resetStore,
        toggleStream,
        setStreaming: setIsStreaming,
        recordDownload,
      }}
    >
      {children}
    </TelemetryContext.Provider>
  );
};

export const useTelemetry = (): TelemetryContextType => {
  const context = useContext(TelemetryContext);
  if (!context) {
    throw new Error("useTelemetry must be used within a TelemetryProvider");
  }
  return context;
};
