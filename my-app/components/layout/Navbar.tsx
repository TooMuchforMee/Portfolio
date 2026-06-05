/**
 * components/layout/Navbar.tsx
 *
 * Responsive top navigation bar.
 *
 * ─── HOW TO EXTEND ──────────────────────────────────────────────────────────
 * • Add nav links to siteConfig.navLinks in lib/constants.ts
 * • Drop a ThemeToggle (shadcn) button next to the CTA area below
 * • Add a <MobileMenu /> sheet component inside the hamburger icon slot
 * ────────────────────────────────────────────────────────────────────────────
 */

import Link from "next/link";
import { siteConfig } from "@/lib/constants";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 max-w-screen-xl items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* ── Brand / Logo ─────────────────────────────────────────────── */}
        <Link
          href="/"
          className="flex items-center gap-2 text-lg font-semibold tracking-tight transition-opacity hover:opacity-80"
        >
          {/* [SLOT] Replace the span below with your <Logo /> SVG component */}
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-primary text-primary-foreground text-sm font-bold">
            M
          </span>
          <span>{siteConfig.name}</span>
        </Link>

        {/* ── Desktop Navigation Links ──────────────────────────────────── */}
        {siteConfig.navLinks.length > 0 && (
          <nav className="hidden md:flex items-center gap-6 text-sm text-muted-foreground">
            {siteConfig.navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        )}

        {/* ── Right-side Actions ────────────────────────────────────────── */}
        <div className="flex items-center gap-3">
          {/*
           * [SLOT] Theme toggle — uncomment after installing the ThemeToggle:
           *   npx shadcn@latest add theme-toggle
           *   <ThemeToggle />
           */}

          {/*
           * [SLOT] Auth buttons — add your Sign-in / Sign-up buttons here.
           * Example:
           *   <Button variant="ghost" size="sm" asChild>
           *     <Link href="/login">Sign in</Link>
           *   </Button>
           *   <Button size="sm" asChild>
           *     <Link href="/signup">Get started</Link>
           *   </Button>
           */}

          {/* [SLOT] Mobile hamburger — add a Sheet-based mobile menu here */}
        </div>

      </div>
    </header>
  );
}
