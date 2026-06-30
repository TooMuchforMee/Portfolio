"use client";

import { useEffect, useRef, useState } from "react";

export default function TextScrollSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const [progress, setProgress] = useState(0);

  // Smooth progress using lerp + rAF
  const rawProgress = useRef(0);
  const smoothProgress = useRef(0);
  const rafRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const handleScroll = () => {
      const rect = section.getBoundingClientRect();
      const totalScrollable = section.offsetHeight - window.innerHeight;
      const scrolled = Math.max(-rect.top, 0);
      rawProgress.current = Math.min(scrolled / totalScrollable, 1);
    };

    const animate = () => {
      // Lerp factor — lower = smoother/slower catch-up
      const lerpFactor = 0.055;
      smoothProgress.current += (rawProgress.current - smoothProgress.current) * lerpFactor;
      setProgress(smoothProgress.current);
      rafRef.current = requestAnimationFrame(animate);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // Slide distance in vw
  const slideDistance = 300;
  const translateX = -progress * slideDistance;

  // Color inversion
  // black(0) → white(1) → black(0) → white(1) → black(0)
  const inv =
    progress < 0.2 ? 0 :
      progress < 0.4 ? 1 :
      progress < 0.6 ? 0 :
      progress < 0.8 ? 1 : 0;
  const bgVal = Math.round(inv * 255);
  const textVal = Math.round((1 - inv) * 255);
  const bg = `rgb(${bgVal},${bgVal},${bgVal})`;
  const textColor = `rgb(${textVal},${textVal},${textVal})`;

  return (
    <section
      ref={sectionRef}
      style={{ position: "relative", height: "500vh" }}
    >
      <div
        style={{
          position: "sticky",
          top: 0,
          height: "100vh",
          overflow: "hidden",
          background: bg,
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-start",
          paddingLeft: "6vw",
        }}
      >
        <h2
          ref={textRef}
          style={{
            fontFamily: "'Arial', 'Helvetica Neue', sans-serif",
            fontSize: "clamp(3rem, 15vw, 15vw)",
            fontWeight: 300,
            color: textColor,
            margin: 0,
            whiteSpace: "nowrap",
            letterSpacing: "-0.03em",
            lineHeight: 1,
            transform: `translateX(${translateX}vw)`,
            willChange: "transform",
            userSelect: "none",
          }}
        >
          <span>Cinematics</span>{" "}
          Story Telling for Platform and Brands
        </h2>

        {/* Scroll hint */}
        <div
          style={{
            position: "absolute",
            bottom: "40px",
            left: "50%",
            transform: "translateX(-50%)",
            opacity: Math.max(1 - progress * 10, 0),
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <div style={{ width: "1px", height: "32px", background: textColor }} />
        </div>
      </div>
    </section>
  );
}
