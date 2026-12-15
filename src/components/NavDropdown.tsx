"use client";

import { ExpandMore } from "@mui/icons-material";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { NAV_FOCUS_RING, type NavItem } from "@/const/nav.data";

interface NavDropdownProps {
  readonly label: string;
  readonly items: readonly NavItem[];
  readonly activeHref: string;
  readonly onNavigate: (href: string) => void;
}

/**
 * Disclosure-style dropdown (button + list of links), not an ARIA menu:
 * the children are plain navigation links, so Tab keeps working normally.
 * Closes on outside click, Escape, link click, or focus leaving the group.
 */
export default function NavDropdown({
  label,
  items,
  activeHref,
  onNavigate,
}: NavDropdownProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const isActive = items.some((item) => item.href === activeHref);

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onFocusIn = (e: FocusEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className={`relative flex items-center gap-0.5 py-1 text-sm font-medium transition-colors after:absolute after:left-0 after:-bottom-0.5 after:h-px after:bg-primary after:w-full after:origin-left after:transition-transform after:duration-(--duration-fast) after:ease-(--ease-smooth-out) ${
          isActive
            ? "text-primary after:scale-x-100"
            : "text-slate-600 dark:text-slate-300 hover:text-gray-900 dark:hover:text-white after:scale-x-0 hover:after:scale-x-100"
        } ${NAV_FOCUS_RING}`}
      >
        {label}
        <ExpandMore
          aria-hidden="true"
          className={`text-[18px]! transition-transform duration-(--duration-fast) ease-(--ease-smooth-out) motion-reduce:transition-none ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Origin-aware panel: grows from the trigger, closes faster than it opens */}
      <div
        id={panelId}
        className={`absolute left-0 top-full z-50 mt-3 min-w-56 origin-top-left border border-slate-200 bg-surface-light shadow-lg transition-[opacity,transform,visibility] ease-(--ease-smooth-out) motion-reduce:transition-none dark:border-slate-700 dark:bg-surface-dark ${
          open
            ? "visible translate-y-0 scale-100 opacity-100 duration-(--duration-fast)"
            : "invisible -translate-y-1 scale-[0.97] opacity-0 duration-(--duration-quick)"
        }`}
      >
        <ul className="py-1">
          {items.map((item) => {
            const current = item.href === activeHref;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={current ? "page" : undefined}
                  onClick={() => {
                    onNavigate(item.href);
                    setOpen(false);
                  }}
                  className={`block px-4 py-2.5 text-sm font-medium transition-colors hover:bg-primary/8 hover:text-primary ${
                    current
                      ? "text-primary"
                      : "text-slate-600 dark:text-slate-300"
                  } focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
