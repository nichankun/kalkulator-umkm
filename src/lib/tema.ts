// src/lib/tema.ts
export const THEMES = {
  satu: `:root {
    --primary: oklch(0.205 0 0);
    --primary-foreground: oklch(0.985 0 0);
    --ring: oklch(0.708 0 0);
  } .dark { --primary: oklch(0.922 0 0); --primary-foreground: oklch(0.205 0 0); }`,

  dua: `:root {
    --primary: oklch(0.577 0.245 27.325);
    --primary-foreground: oklch(0.971 0.013 17.38);
  } .dark { --primary: oklch(0.637 0.237 25.331); }`,

  tiga: `:root {
    --primary: oklch(0.586 0.253 17.585);
    --primary-foreground: oklch(0.969 0.015 12.422);
  } .dark { --primary: oklch(0.645 0.246 16.439); }`,

  empat: `:root {
    --primary: oklch(0.646 0.222 41.116);
    --primary-foreground: oklch(0.98 0.016 73.684);
  } .dark { --primary: oklch(0.705 0.213 47.604); }`,

  lima: `:root {
    --primary: oklch(0.648 0.2 131.684);
    --primary-foreground: oklch(0.986 0.031 120.757);
  } .dark { --primary: oklch(0.648 0.2 131.684); }`,

  enam: `:root {
    --primary: oklch(0.488 0.243 264.376);
    --primary-foreground: oklch(0.97 0.014 254.604);
  } .dark { --primary: oklch(0.488 0.243 264.376); }`,

  tujuh: `:root {
    --primary: oklch(0.852 0.199 91.936);
    --primary-foreground: oklch(0.421 0.095 57.708);
  } .dark { --primary: oklch(0.795 0.184 86.047); }`,

  delapan: `:root {
    --primary: oklch(0.541 0.281 293.009);
    --primary-foreground: oklch(0.969 0.016 293.756);
  } .dark { --primary: oklch(0.606 0.25 292.717); }`,
} as const;
