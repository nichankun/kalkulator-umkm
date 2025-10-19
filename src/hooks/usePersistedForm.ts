// src/hooks/usePersistedForm.ts
"use client";

import * as React from "react";
import type { NilaiFormulir } from "@/lib/formschema";

const STORAGE_KEY = "kalkulator-usaha-data";

export function usePersistedForm(initial: NilaiFormulir) {
  const [data, setData] = React.useState<NilaiFormulir>(initial);

  // 🔁 Load dari localStorage saat pertama kali render
  React.useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setData(JSON.parse(saved));
      }
    } catch (err) {
      console.error("Gagal memuat data tersimpan:", err);
    }
  }, []);

  // 💾 Simpan setiap kali data berubah
  React.useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (err) {
      console.error("Gagal menyimpan data:", err);
    }
  }, [data]);

  // 🧹 Tambahkan reset jika user ingin mulai ulang
  const resetData = React.useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setData(initial);
  }, [initial]);

  return { data, setData, resetData };
}
