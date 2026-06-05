/**
 * app/page.tsx
 *
 * Homepage — intentionally minimal.
 * This is your blank canvas for adding marketing or registry components.
 *
 * ─── HOW TO EXTEND ──────────────────────────────────────────────────────────
 * Add your shadcn/ui registry blocks or custom sections below.
 *
 * Example structure:
 *
 *   import { HeroSection }       from "@/components/sections/HeroSection"
 *   import { FeaturesSection }   from "@/components/sections/FeaturesSection"
 *   import { PricingSection }    from "@/components/sections/PricingSection"
 *   import { TestimonialsSection } from "@/components/sections/TestimonialsSection"
 *   import { FaqSection }        from "@/components/sections/FaqSection"
 *   import { CtaSection }        from "@/components/sections/CtaSection"
 *
 * Then render them in order inside the <> fragment below.
 * ────────────────────────────────────────────────────────────────────────────
 */

import { Header01 } from "@/components/header-01"
import { HeroSection04 } from "@/components/hero-04"

export default function HomePage() {
  return (
    <>
      <Header01 />

      {/* ── [SLOT] Add your page sections here ───────────────────────── */}
      {/* Example: <HeroSection /> */}
      {/* Example: <FeaturesSection /> */}
      {/* Example: <PricingSection /> */}
      {/* ─────────────────────────────────────────────────────────────── */}
    </>
  );
}
