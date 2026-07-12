"use client";

import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "pulsestack:watchlist";

export function useWatchlist() {
  const [watched, setWatched] = useState<Set<string>>(new Set());

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setWatched(new Set(JSON.parse(raw)));
    } catch {
      // ignore malformed storage
    }
  }, []);

  const toggle = useCallback((id: string) => {
    setWatched((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(next)));
      } catch {
        // storage unavailable — watchlist just won't persist
      }
      return next;
    });
  }, []);

  return { watched, toggle };
}
