/**
 * lib/constants.ts
 *
 * Central place for all site-wide constants.
 * Update these values to match your project.
 */

export const siteConfig = {
  name: "My App",
  description: "A clean, minimal Next.js starter template.",
  url: "https://yoursite.com",
  ogImage: "/og.png",
  /** Navigation links rendered in the Navbar */
  navLinks: [
    // { label: "Features", href: "/features" },
    // { label: "Pricing",  href: "/pricing"  },
    // { label: "Blog",     href: "/blog"     },
    // { label: "Docs",     href: "/docs"     },
  ] as { label: string; href: string }[],
  /** Links rendered in the Footer */
  footerLinks: [
    // { label: "Privacy", href: "/privacy" },
    // { label: "Terms",   href: "/terms"   },
  ] as { label: string; href: string }[],
};
