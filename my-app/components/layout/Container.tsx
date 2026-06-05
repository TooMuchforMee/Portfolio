/**
 * components/layout/Container.tsx
 *
 * A reusable responsive container wrapper.
 * Provides consistent max-width and horizontal padding across all pages.
 *
 * Usage:
 *   <Container>
 *     <YourContent />
 *   </Container>
 *
 *   <Container className="py-24">  {/* custom vertical spacing *\/}
 *     <YourSection />
 *   </Container>
 */

import { cn } from "@/lib/utils";

interface ContainerProps {
  children: React.ReactNode;
  /** Optional extra classes — e.g. vertical padding, background, etc. */
  className?: string;
  /** Semantic HTML element to render (default: "div") */
  as?: React.ElementType;
}

export function Container({
  children,
  className,
  as: Tag = "div",
}: ContainerProps) {
  return (
    <Tag
      className={cn(
        "mx-auto w-full max-w-screen-xl px-4 sm:px-6 lg:px-8",
        className
      )}
    >
      {children}
    </Tag>
  );
}
