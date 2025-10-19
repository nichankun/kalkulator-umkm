"use client";

import * as React from "react";
import { usePathname } from "next/navigation";

export function ScrollManager() {
  const pathname = usePathname();

  React.useEffect(() => {
    // 🔧 Pastikan scrollRestoration tidak override scroll kita
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    // 🧠 Scroll ke atas saat route berubah
    const timeout = window.setTimeout(() => {
      // pakai smooth di client modern, fallback ke instant
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 50);

    return () => {
      clearTimeout(timeout);
    };
  }, [pathname]); // 🪄 setiap kali path berubah, scroll ke atas

  return null;
}
