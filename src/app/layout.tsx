import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { LangProvider } from "@/components/LangProvider";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { StarField } from "@/components/StarField";

export const metadata: Metadata = {
  metadataBase: new URL("https://miletus-engine.psyverse.fun"),
  title: "Miletus Engine · 米利都引擎 — The Birth of Rational Thought",
  description:
    "A bilingual, civilization-scale exploration of how humanity moved from myth to rational inquiry — and how the Milesian philosophers helped ignite science, mathematics, and technological civilization.",
  keywords: [
    "Miletus", "Thales", "Anaximander", "Anaximenes", "Ionian philosophy", "history of science",
    "mythos logos", "natural philosophy", "archē", "apeiron", "birth of science",
    "米利都", "泰勒斯", "阿那克西曼德", "阿那克西美尼", "科学史", "理性思想", "自然哲学",
  ],
  authors: [{ name: "Gewenbo", url: "https://psyverse.fun" }],
  alternates: { canonical: "/", languages: { en: "/", "zh-CN": "/", "x-default": "/" } },
  openGraph: {
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Miletus Engine · 米利都引擎" }],
    title: "Miletus Engine · 米利都引擎",
    description:
      "From myth to logos: how rational inquiry, trade, mathematics, and astronomy co-evolved into technological civilization — from ancient Ionia to the age of AI.",
    url: "https://miletus-engine.psyverse.fun/",
    siteName: "Psyverse",
    type: "website",
    locale: "en_US",
    alternateLocale: ["zh_CN"],
  },
  twitter: {
    images: ["/twitter-image.png"],
    card: "summary_large_image",
    title: "Miletus Engine · 米利都引擎",
    description: "The birth of rational thought, natural philosophy, and technological civilization.",
  },
  robots: { index: true, follow: true },
  other: { "theme-color": "#070d18" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Spectral:ital,wght@0,300;0,400;0,500;0,600;1,400&family=JetBrains+Mono:wght@400;500&family=Noto+Serif+SC:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen">
        <LangProvider>
          <StarField />
          <Nav />
          <main>{children}</main>
          <Footer />
        </LangProvider>
        <Script src="https://analytics-dashboard-two-blue.vercel.app/tracker.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
