// src/hooks/usePersistedForm.ts
"use client";

import * as React from "react";

interface PersistedMeta<T> {
  version: number;
  data: T;
}

export function usePersistedForm<T extends object>(
  initial: T,
  storageKey = "kalkulator-usaha-data",
  version = 1
) {
  const [data, setData] = React.useState<T>(initial);
  const [isReady, setIsReady] = React.useState(false);
  const loadedRef = React.useRef(false);

  React.useEffect(() => {
    if (loadedRef.current) return;
    loadedRef.current = true;

    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved) as PersistedMeta<T> | T;

        if (
          typeof parsed === "object" &&
          parsed !== null &&
          "data" in parsed &&
          "version" in parsed
        ) {
          const meta = parsed as PersistedMeta<T>;
          if (meta.version === version) {
            setData({ ...initial, ...meta.data });
          } else {
            console.warn(
              `[usePersistedForm] Versi data berbeda (saat ini ${meta.version}, diharapkan ${version}). Reset...`
            );
            localStorage.removeItem(storageKey);
            setData(initial);
          }
        } else {
          setData({ ...initial, ...(parsed as T) });
        }
      } else {
        setData(initial);
      }
    } catch (err) {
      console.error("[usePersistedForm] Gagal memuat data:", err);
      setData(initial);
    } finally {
      setTimeout(() => setIsReady(true), 100);
    }
  }, [initial, storageKey, version]);

  const firstSave = React.useRef(true);

  React.useEffect(() => {
    if (!isReady) return;
    if (firstSave.current) {
      firstSave.current = false;
      return;
    }

    const timeout = setTimeout(() => {
      try {
        const wrapped: PersistedMeta<T> = { version, data };
        localStorage.setItem(storageKey, JSON.stringify(wrapped));
      } catch (err) {
        console.error("[usePersistedForm] Gagal menyimpan data:", err);
      }
    }, 400);

    return () => clearTimeout(timeout);
  }, [data, storageKey, isReady, version]);

  const resetData = React.useCallback(() => {
    try {
      localStorage.removeItem(storageKey);
    } catch (err) {
      console.error("[usePersistedForm] Gagal menghapus data:", err);
    }
    setData(initial);
  }, [initial, storageKey]);

  const setDataSafe = React.useCallback((update: T | ((prev: T) => T)) => {
    setData((prev) => {
      const next =
        typeof update === "function" ? (update as (p: T) => T)(prev) : update;
      try {
        return JSON.stringify(prev) !== JSON.stringify(next) ? next : prev;
      } catch {
        return next;
      }
    });
  }, []);

  return { data, setData: setDataSafe, resetData, isReady };
}
