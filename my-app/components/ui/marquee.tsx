"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface MarqueeProps {
  className?: string;
  reverse?: boolean;
  pauseOnHover?: boolean;
  children?: React.ReactNode;
  speed?: number; // duration in seconds
  gap?: string | number;
  fade?: boolean;
}

export function Marquee({
  className,
  reverse = false,
  pauseOnHover = true,
  children,
  speed = 25,
  gap = "80px",
  fade = false,
}: MarqueeProps) {
  const gapValue = typeof gap === "number" ? `${gap}px` : gap;
  const duration = `${speed}s`;

  // Generate a random class prefix or just use custom class names to avoid collision
  const animationNameLeft = `marquee-left-${speed}-${gapValue.replace(/[^a-zA-Z0-9]/g, "")}`;
  const animationNameRight = `marquee-right-${speed}-${gapValue.replace(/[^a-zA-Z0-9]/g, "")}`;

  return (
    <div
      className={cn(
        "group relative flex overflow-hidden p-2 select-none",
        fade && [
          "after:absolute after:right-0 after:top-0 after:z-10 after:h-full after:w-1/6 after:bg-gradient-to-l after:from-background after:to-transparent after:content-['']",
          "before:absolute before:left-0 before:top-0 before:z-10 before:h-full before:w-1/6 before:bg-gradient-to-r before:from-background before:to-transparent before:content-['']",
        ],
        className
      )}
      style={{
        gap: gapValue,
      }}
    >
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes ${animationNameLeft} {
          0% { transform: translateX(0); }
          100% { transform: translateX(calc(-100% - ${gapValue})); }
        }
        @keyframes ${animationNameRight} {
          0% { transform: translateX(calc(-100% - ${gapValue})); }
          100% { transform: translateX(0); }
        }
        .anim-${animationNameLeft} {
          animation: ${animationNameLeft} ${duration} linear infinite;
        }
        .anim-${animationNameRight} {
          animation: ${animationNameRight} ${duration} linear infinite;
        }
      `}} />
      <div
        className={cn(
          "flex shrink-0 items-center justify-around min-w-full",
          reverse ? `anim-${animationNameRight}` : `anim-${animationNameLeft}`,
          pauseOnHover && "group-hover:[animation-play-state:paused]"
        )}
        style={{ gap: gapValue }}
      >
        {children}
      </div>
      <div
        className={cn(
          "flex shrink-0 items-center justify-around min-w-full",
          reverse ? `anim-${animationNameRight}` : `anim-${animationNameLeft}`,
          pauseOnHover && "group-hover:[animation-play-state:paused]"
        )}
        style={{ gap: gapValue }}
        aria-hidden="true"
      >
        {children}
      </div>
    </div>
  );
}
