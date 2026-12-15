"use client";

import { useEffect, useRef, useState } from "react";

type RevealTag = "div" | "li" | "h2" | "p" | "ul";

interface RevealProps {
  as?: RevealTag;
  className?: string;
  style?: React.CSSProperties;
  delayIndex?: number;
  children: React.ReactNode;
}

/**
 * Scroll-reveal wrapper that stays visible for above-the-fold content and
 * animates below-the-fold items once on intersection.
 */
export default function Reveal({
  as: Tag = "div",
  className = "",
  style,
  delayIndex = 0,
  children,
}: RevealProps) {
  const elRef = useRef<HTMLElement | null>(null);
  const [phase, setPhase] = useState<"idle" | "pre" | "in">("idle");

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;

    if (el.getBoundingClientRect().top <= window.innerHeight * 0.92) {
      return;
    }

    setPhase("pre");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        requestAnimationFrame(() => setPhase("in"));
        observer.disconnect();
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const delayStyle =
    delayIndex > 0
      ? ({ "--d": `${Math.min(delayIndex, 4) * 70}ms`, ...style } as React.CSSProperties)
      : style;

  const stateClass = phase === "pre" ? " pre" : phase === "in" ? " in" : "";
  const classes = `rv${stateClass}${className ? ` ${className}` : ""}`;

  const setRef = (node: HTMLElement | null) => {
    elRef.current = node;
  };

  return (
    <Tag ref={setRef} className={classes} style={delayStyle}>
      {children}
    </Tag>
  );
}
