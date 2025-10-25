"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";

export function DonasiSection() {
  return (
    <section className="w-full mt-10 mb-6 flex flex-col items-center text-center">
      <h2 className="text-lg md:text-xl font-semibold mb-2">
        Dukung Pengembangan Kalkulator
      </h2>

      <p className="text-sm text-muted-foreground max-w-md">
        Kalkulator ini gratis. Kalau kamu merasa terbantu, boleh banget traktir
        kopi buat bantu pengembang lanjut ngembangin fitur baru.
      </p>

      <div className="mt-5">
        <Button asChild>
          <a
            href="https://teer.id/nichan_kun"
            target="_blank"
            rel="noopener noreferrer"
          >
            ☕ Traktir Kopi
          </a>
        </Button>
      </div>

      <p className="mt-4 text-xs text-muted-foreground">
        Dukunganmu membantu proyek ini terus berjalan.
      </p>
    </section>
  );
}
