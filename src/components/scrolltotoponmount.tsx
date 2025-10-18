"use client";

import * as React from "react";

export function ScrollToTopOnMount() {
  React.useEffect(() => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "auto" }); // ✅ valid dan cepat
    }
  }, []);

  return null; // komponen ini tidak perlu render apa pun
}
