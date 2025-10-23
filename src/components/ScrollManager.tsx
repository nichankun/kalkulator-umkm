// src/components/ScrollManager.tsx
"use client";

import * as React from "react";
import { usePathname } from "next/navigation";

export function ScrollManager() {
  const pathname = usePathname();
  const prevPathRef = React.useRef("");

  React.useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    if (prevPathRef.current !== pathname) {
      prevPathRef.current = pathname;

      const timeout = window.setTimeout(() => {
        const scrollContainers =
          document.querySelectorAll("[data-scroll-lock]");
        if (
          scrollContainers.length === 0 &&
          document.body.scrollHeight > window.innerHeight * 1.5
        ) {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      }, 120);

      return () => clearTimeout(timeout);
    }
  }, [pathname]);

  return null;
}
