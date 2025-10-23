"use client";

import * as React from "react";

interface PersistedMeta<T> {
  version: number;
  data: T;
}

export function usePersistedForm<T extends object>(
  initial: T,
  storageKey = "kalkulator-usaha-data",
  version = 1 // ⬅️ Increment kalau struktur berubah
) {
  const [data, setData] = React.useState<T>(initial);
  const [isReady, setIsReady] = React.useState(false);
  const hasLoadedRef = React.useRef(false);

  // 🧠 Load data dari localStorage (sekali saja)
  React.useEffect(() => {
    if (hasLoadedRef.current) return;
    hasLoadedRef.current = true;

    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved) as PersistedMeta<T> | T;

        // 🔍 Cek apakah data punya versi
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
              `[usePersistedForm] Data version mismatch (found ${meta.version}, expected ${version}). Resetting...`
            );
            localStorage.removeItem(storageKey);
            setData(initial);
          }
        } else {
          // 🧩 Old data (tanpa versi)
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

  // 💾 Simpan ke localStorage (debounced)
  const firstSaveRef = React.useRef(true);
  React.useEffect(() => {
    if (!isReady) return;
    if (firstSaveRef.current) {
      firstSaveRef.current = false;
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

  // 🧹 Reset data (hapus dari localStorage)
  const resetData = React.useCallback(() => {
    try {
      localStorage.removeItem(storageKey);
    } catch (err) {
      console.error("[usePersistedForm] Gagal menghapus data:", err);
    }
    setData(initial);
  }, [initial, storageKey]);

  // 🧩 Safe setter — cuma update kalau beda
  const setDataSafe = React.useCallback((updater: T | ((prev: T) => T)) => {
    setData((prev) => {
      const next =
        typeof updater === "function"
          ? (updater as (p: T) => T)(prev)
          : updater;
      try {
        return JSON.stringify(prev) !== JSON.stringify(next) ? next : prev;
      } catch {
        return next;
      }
    });
  }, []);

  return { data, setData: setDataSafe, resetData, isReady };
}
