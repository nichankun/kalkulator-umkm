import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";
import { ThemeProvider } from "@/components/providertema";
import { ThemeToggle } from "@/components/toggletema";
import { RegisterSW } from "./register-sw";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kalkulator Usaha UMKM – Hitung Modal & Laba Instan",
  description:
    "Platform gratis untuk membantu pelaku UMKM menghitung modal awal, biaya produksi, dan laba bersih secara cepat dan praktis.",
  metadataBase: new URL("https://kalkulatorumkm.id"),
  manifest: "/manifest.webmanifest",

  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://kalkulatorumkm.id",
    siteName: "Kalkulator Usaha UMKM",
    title: "Kalkulator Usaha UMKM – Hitung Modal & Laba Instan",
    description:
      "Hitung modal awal, biaya produksi, dan estimasi keuntungan usahamu hanya dalam hitungan menit.",
    images: [
      {
        url: "https://kalkulatorumkm.id/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Kalkulator Usaha UMKM",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@kalkulatorumkm",
    creator: "@kalkulatorumkm",
    title: "Kalkulator Usaha UMKM – Hitung Modal & Laba Instan",
    description:
      "Hitung modal awal, biaya produksi, dan estimasi keuntungan usahamu secara instan. Gratis dan 100% offline.",
    images: ["https://kalkulatorumkm.id/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    "max-snippet": -1,
    "max-image-preview": "large",
    "max-video-preview": -1,
  },
  alternates: {
    canonical: "https://kalkulatorumkm.id",
  },
};
export const viewport = {
  themeColor: "#3b82f6",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" suppressHydrationWarning className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground min-h-screen flex flex-col relative`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {/* ✅ Konten utama */}
          <main className="flex-1 min-w-0">{children}</main>

          <Toaster richColors position="top-center" />

          {/* 🌏 Footer */}
          <footer className="mt-20 border-t border-muted/30 bg-gradient-to-b from-muted/10 to-background py-10 text-center text-xs sm:text-sm text-muted-foreground print:hidden">
            <div className="max-w-4xl mx-auto px-4 space-y-3">
              <p className="font-medium text-foreground text-sm sm:text-base">
                Dibuat dengan cinta untuk mendukung{" "}
                <span className="font-semibold">UMKM Indonesia</span>
              </p>

              <p className="leading-relaxed text-foreground/90 max-w-2xl mx-auto text-pretty">
                <strong>Kalkulator Usaha</strong> – Hitung{" "}
                <span className="font-medium">modal awal</span>,{" "}
                <span className="font-medium">biaya produksi</span>, dan{" "}
                <span className="font-medium">keuntungan</span> usahamu secara
                otomatis dan mudah dipahami.
              </p>

              <p className="text-[11px] sm:text-xs text-muted-foreground/80 pt-2">
                © {new Date().getFullYear()} Kalkulator Usaha UMKM. Semua hak
                dilindungi.
              </p>
            </div>
          </footer>

          {/* 🌓 Toggle di tengah atas layar */}
          <div className="fixed top-6 right-6 z-50">
            <ThemeToggle />
          </div>

          {/* 🧠 PWA service worker aktif */}
          <RegisterSW />
        </ThemeProvider>
      </body>
    </html>
  );
}
