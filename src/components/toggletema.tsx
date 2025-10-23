// src/components/toggletema.tsx
"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Sun, Moon, Laptop } from "lucide-react";
import { THEMES } from "@/lib/tema";

type ThemeKey = keyof typeof THEMES;
const THEME_KEYS = Object.keys(THEMES) as ThemeKey[];

export function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);
  const [activeColor, setActiveColor] = React.useState<ThemeKey>("lima");

  const applyThemeColor = React.useCallback((key: ThemeKey) => {
    const css = THEMES[key];
    let styleTag = document.getElementById(
      "dynamic-theme"
    ) as HTMLStyleElement | null;

    if (!styleTag) {
      styleTag = document.createElement("style");
      styleTag.id = "dynamic-theme";
      document.head.appendChild(styleTag);
    }

    styleTag.innerHTML = css;
    setActiveColor(key);
    localStorage.setItem("themeColor", key);
  }, []);

  React.useEffect(() => {
    setMounted(true);

    const savedColor =
      (localStorage.getItem("themeColor") as ThemeKey) || "lima";
    if (THEMES[savedColor]) applyThemeColor(savedColor);

    // biar gak flicker di SSR
    document.documentElement.style.transition = "background-color 0.2s ease";
  }, [applyThemeColor]);

  if (!mounted) return null;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          aria-label="Ganti tema"
          className="transition-transform hover:scale-105"
        >
          {resolvedTheme === "dark" ? (
            <Moon className="h-5 w-5 transition-all duration-300" />
          ) : resolvedTheme === "light" ? (
            <Sun className="h-5 w-5 transition-all duration-300" />
          ) : (
            <Laptop className="h-5 w-5 transition-all duration-300" />
          )}
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="min-w-[11rem] space-y-1">
        {/* 🌗 Ganti tema terang/gelap */}
        <DropdownMenuItem
          onClick={() => setTheme("light")}
          aria-checked={theme === "light"}
          role="menuitemradio"
        >
          ☀️ Tema Terang
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => setTheme("dark")}
          aria-checked={theme === "dark"}
          role="menuitemradio"
        >
          🌙 Tema Gelap
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => setTheme("system")}
          aria-checked={theme === "system"}
          role="menuitemradio"
        >
          🖥️ Ikuti Sistem
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        {/* 🎨 Pilih warna utama */}
        <div className="px-2 py-1 text-xs font-semibold text-muted-foreground">
          🎨 Warna Aksen
        </div>

        <div className="grid grid-cols-4 gap-2 px-2 pb-2">
          {THEME_KEYS.map((key) => {
            const primaryMatch = THEMES[key].match(/--primary:\s*([^;]+)/);
            const bg = primaryMatch ? primaryMatch[1].trim() : "#000";

            return (
              <button
                key={key}
                onClick={() => applyThemeColor(key)}
                className={`w-6 h-6 rounded-full border-2 transition-all ${
                  activeColor === key
                    ? "scale-110 border-ring"
                    : "border-border hover:scale-110"
                }`}
                style={{ backgroundColor: bg }}
                title={`Tema warna ${key}`}
              />
            );
          })}
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
