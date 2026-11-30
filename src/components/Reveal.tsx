"use client";

import {
  useEffect,
  useRef,
  type CSSProperties,
  type ElementType,
  type ReactNode,
} from "react";

interface RevealProps {
  readonly as?: "div" | "article" | "header" | "li";
  readonly className?: string;
  /** Stagger position; each step adds ~80ms of delay. */
  readonly index?: number;
  readonly children: ReactNode;
}

/**
 * Fades + lifts its children into place the first time they enter the viewport.
 * Visual state lives in globals.css (.t-reveal); this only flips data-revealed.
 */
export default function Reveal({
  as = "div",
  className = "",
  index = 0,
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
      className={`t-reveal ${className}`}
      style={{ "--reveal-i": Math.min(index, 4) } as CSSProperties}
    >
      {children}
    </Tag>
  );
}
