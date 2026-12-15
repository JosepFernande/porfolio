"use client";

import {
  useEffect,
  useRef,
  type CSSProperties,
  type ElementType,
  type ReactNode,
} from "react";

interface RevealProps {
  readonly as?: "div" | "article" | "header" | "li" | "section";
  readonly id?: string;
  readonly className?: string;
  /** Stagger position; each step adds ~80ms of delay. */
  readonly index?: number;
  /**
   * Fade + lift the whole element. Turn off when only its parts animate
   * (a .t-rule hairline or .t-cascade children).
   */
  readonly fade?: boolean;
  readonly children: ReactNode;
}

/**
 * Flips data-revealed the first time the element enters the viewport.
 * Visual state lives in globals.css (.t-reveal, .t-rule, .t-cascade).
 */
export default function Reveal({
  as = "div",
  id,
  className = "",
  index = 0,
  fade = true,
  children,
}: RevealProps) {
  const Tag = as as ElementType;
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.revealed = "true";
        observer.disconnect();
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      id={id}
      className={`${fade ? "t-reveal" : ""} ${className}`}
      style={{ "--reveal-i": Math.min(index, 4) } as CSSProperties}
    >
      {children}
    </Tag>
  );
}
