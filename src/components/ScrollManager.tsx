"use client";

import { useEffect } from "react";

export function ScrollManager() {
  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    // Jalankan setelah layout selesai render biar gak loncat
    const timeout = setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "instant" });
    }, 100);

    return () => clearTimeout(timeout);
  }, []);

  return null;
}
