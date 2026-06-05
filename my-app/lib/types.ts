/**
 * lib/types.ts
 *
 * Shared TypeScript types used across the project.
 * Add your domain types here as the project grows.
 */

/** A simple navigation link used in Navbar and Footer */
export interface NavLink {
  label: string;
  href: string;
  /** Optional: open in new tab */
  external?: boolean;
}

/** Generic children prop shorthand */
export interface WithChildren {
  children: React.ReactNode;
}

/** Generic className prop shorthand */
export interface WithClassName {
  className?: string;
}

/*
 * [SLOT] Add your page/section-specific types below.
 *
 * Examples:
 *
 * export interface Feature {
 *   icon: React.ElementType;
 *   title: string;
 *   description: string;
 * }
 *
 * export interface PricingPlan {
 *   name: string;
 *   price: string;
 *   features: string[];
 *   highlighted?: boolean;
 * }
 *
 * export interface Testimonial {
 *   author: string;
 *   role: string;
 *   quote: string;
 *   avatar?: string;
 * }
 */
