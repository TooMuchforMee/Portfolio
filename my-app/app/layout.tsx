/**
 * app/layout.tsx
 *
 * Root layout — wraps every page with Navbar + Footer.
 * Uses Geist Sans & Geist Mono from Google Fonts via next/font.
 *
 * ─── HOW TO EXTEND ──────────────────────────────────────────────────────────
 * • Dark-mode toggle: wrap <html> in a ThemeProvider from "next-themes"
 *   and add suppressHydrationWarning to <html>.
 * • Analytics: add your <Analytics /> component before </body>
 * • Global providers (React Query, Auth, etc.): wrap {children} here
 * ────────────────────────────────────────────────────────────────────────────
 */

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { Navbar, Footer } from "@/components/layout";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { siteConfig } from "@/lib/constants";

/* ── Fonts ──────────────────────────────────────────────────────────────── */
const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

/* ── Metadata ────────────────────────────────────────────────────────────── */
export const metadata: Metadata = {
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  metadataBase: new URL(siteConfig.url),
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

/* ── Root Layout ─────────────────────────────────────────────────────────── */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    /*
     * [SLOT] If using next-themes for dark-mode toggle, add:
     *   suppressHydrationWarning
     * to the <html> element and wrap with <ThemeProvider>.
     */
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >

          {/* ── Navigation ─────────────────────────────────────────────── */}
          <Navbar />

          {/* ── Page Content ───────────────────────────────────────────── */}
          <main className="flex-1">
            {/*
             * [SLOT] Global page wrappers / providers go here.
             * e.g. <Toaster />, <ProgressBar />, <QueryClientProvider>
             */}
            {children}
          </main>

          {/* ── Footer ─────────────────────────────────────────────────── */}
          <Footer />

        </ThemeProvider>
      </body>
    </html>
  );
}
