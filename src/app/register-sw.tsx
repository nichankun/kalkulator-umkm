"use client";

import { useEffect } from "react";

export function RegisterSW() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!("serviceWorker" in navigator)) return;

    const registerSW = async () => {
      try {
        const registration = await navigator.serviceWorker.register("/sw.js", {
          scope: "/",
          updateViaCache: "none",
        });

        console.log("✅ Service Worker registered:", registration);

        // 🔁 Cek update baru
        registration.onupdatefound = () => {
          const newWorker = registration.installing;
          if (!newWorker) return;

          newWorker.onstatechange = () => {
            if (
              newWorker.state === "installed" &&
              navigator.serviceWorker.controller &&
              !sessionStorage.getItem("reloaded")
            ) {
              console.log("🆕 Versi baru terdeteksi, reload halaman...");
              sessionStorage.setItem("reloaded", "true");
              window.location.reload();
            }
          };
        };

        // 🧩 Auto-check update tiap 30 menit
        setInterval(() => registration.update(), 30 * 60 * 1000);
      } catch (err) {
        console.error("❌ Gagal register Service Worker:", err);
      }
    };

    registerSW();
  }, []);

  return null;
}
