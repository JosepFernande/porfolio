"use client";

import { useEffect, useRef } from "react";

export type CaseVisualVariant =
  | "admin"
  | "medical"
  | "commerce"
  | "migration"
  | "tenant"
  | "tokens"
  | "cycle";

interface CaseVisualProps {
  readonly variant: CaseVisualVariant;
  readonly label: string;
  readonly className?: string;
}

// Solid strokes get drawn; dashed strokes and fill-only shapes fade in instead,
// because pathLength would rescale their dash pattern.
const SHAPES = "path, rect, circle, ellipse, line, polyline, polygon";
const MAX_STAGGER_STEPS = 14;

/**
 * Draws the diagram stroke by stroke the first time it scrolls into view.
 * The server render is the finished drawing: the effect only hides it when
 * the diagram is still offscreen, so nothing visible ever blinks out.
 */
function useInkDraw() {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    if (globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const box = svg.getBoundingClientRect();
    const alreadyVisible = box.bottom > 0 && box.top < globalThis.innerHeight && box.height > 0;
    if (alreadyVisible) return;

    let step = 0;
    svg.querySelectorAll<SVGElement>(SHAPES).forEach((el) => {
      const fadesOnly =
        el.getAttribute("stroke") === "none" || el.hasAttribute("stroke-dasharray");
      if (fadesOnly) {
        el.classList.add("t-fade");
        return;
      }
      el.setAttribute("pathLength", "1");
      el.classList.add("t-stroke");
      el.style.setProperty("--n", String(Math.min(step++, MAX_STAGGER_STEPS)));
    });
    svg.dataset.draw = "pending";

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        svg.dataset.draw = "done";
        observer.disconnect();
      },
      { rootMargin: "0px 0px -15% 0px", threshold: 0 },
    );
    observer.observe(svg);
    return () => observer.disconnect();
  }, []);

  return ref;
}

/**
 * Abstract, self-contained diagrams used instead of remote stock images.
 * They follow the theme tokens: the wrapper opts into the dark scope so the
 * strokes use the Ember Night accent on the dark ink panel.
 */
export default function CaseVisual({
  variant,
  label,
  className = "",
}: CaseVisualProps) {
  const svgRef = useInkDraw();

  return (
    <div className={`dark bg-panel text-primary ${className}`}>
      <svg
        ref={svgRef}
        role="img"
        aria-label={label}
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid meet"
        className="t-draw h-full w-full"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect width="400" height="300" fill="none" stroke="none" />
        <circle cx="352" cy="44" r="70" className="fill-primary/10" stroke="none" />
        <circle cx="38" cy="262" r="54" className="fill-primary/10" stroke="none" />
        {VARIANTS[variant]}
      </svg>
    </div>
  );
}

const VARIANTS: Record<CaseVisualVariant, React.ReactNode> = {
  // Three tenant subdomains on one API, plus a separate superadmin plane
  tenant: (
    <>
      <rect x="30" y="40" width="64" height="48" rx="10" />
      <path d="M42 58h40M42 70h24" />
      <rect x="118" y="40" width="64" height="48" rx="10" />
      <path d="M130 58h40M130 70h24" />
      <rect x="206" y="40" width="64" height="48" rx="10" />
      <path d="M218 58h40M218 70h24" />
      <rect x="40" y="150" width="220" height="64" rx="14" className="fill-primary/20" />
      <path d="M62 182h176M62 198h96" />
      <path d="M62 88v62M150 88v62M238 88v62" />
      <path d="M300 40v200" strokeDasharray="6 8" />
      <rect x="318" y="108" width="56" height="84" rx="12" />
      <path d="M330 132h32M330 150h20M330 168h28" />
    </>
  ),
  // Three stacked token layers feeding a per-client theme
  tokens: (
    <>
      <rect x="40" y="52" width="170" height="44" rx="10" />
      <rect x="40" y="128" width="170" height="44" rx="10" className="fill-primary/10" />
      <rect x="40" y="204" width="170" height="44" rx="10" className="fill-primary/20" />
      <path d="M58 74h60M58 150h82M58 226h104" />
      <path d="M125 96v32M125 172v32" />
      <path d="M210 74h40M210 150h40M210 226h40" />
      <circle cx="310" cy="74" r="26" />
      <circle cx="310" cy="150" r="26" className="fill-primary/20" />
      <circle cx="310" cy="226" r="26" className="fill-primary/40" />
    </>
  ),
  // Central admin console connected to operational modules and a mobile client
  admin: (
    <>
      <rect x="140" y="105" width="120" height="90" rx="16" className="fill-primary/20" />
      <path d="M160 135h80M160 155h56M160 175h68" />
      <rect x="36" y="48" width="76" height="52" rx="12" />
      <rect x="36" y="200" width="76" height="52" rx="12" />
      <rect x="288" y="48" width="76" height="52" rx="12" />
      <path d="M112 74l28 36M112 226l28-36M288 74l-28 36" />
      <rect x="300" y="190" width="44" height="76" rx="10" />
      <path d="M260 165l40 40M314 252h16" />
    </>
  ),
  // Table of records plus a form card
  medical: (
    <>
      <rect x="40" y="50" width="190" height="200" rx="16" />
      <path d="M40 92h190M40 134h190M40 176h190M110 92v158" />
      <rect x="258" y="50" width="102" height="120" rx="14" className="fill-primary/20" />
      <path d="M278 82h62M278 106h62M278 130h40" />
      <circle cx="309" cy="214" r="26" />
      <path d="M309 200v28M295 214h28" />
    </>
  ),
  // Three roles connected to a shared map
  commerce: (
    <>
      <circle cx="70" cy="70" r="26" />
      <circle cx="70" cy="150" r="26" />
      <circle cx="70" cy="230" r="26" />
      <path d="M96 70l76 52M96 150h76M96 230l76-52" />
      <rect x="172" y="90" width="196" height="120" rx="18" className="fill-primary/20" />
      <path d="M172 150h196M270 90v120" />
      <path d="M300 118a16 16 0 0 1 32 0c0 14-16 32-16 32s-16-18-16-32z" className="fill-primary/40" />
      <circle cx="316" cy="118" r="5" />
    </>
  ),
  // Legacy block migrating progressively into modular lazy-loaded blocks
  migration: (
    <>
      <rect x="36" y="80" width="110" height="140" rx="16" strokeDasharray="6 8" />
      <path d="M56 114h70M56 140h70M56 166h46" strokeDasharray="6 8" />
      <path d="M156 150h56M200 138l14 12-14 12" />
      <rect x="236" y="56" width="128" height="52" rx="12" className="fill-primary/20" />
      <rect x="236" y="124" width="128" height="52" rx="12" className="fill-primary/20" />
      <rect x="236" y="192" width="128" height="52" rx="12" />
      <path d="M256 82h60M256 150h60M256 218h60" />
    </>
  ),
  // Iterative delivery cycle
  cycle: (
    <>
      <path d="M130 150a70 70 0 0 1 120-49" />
      <path d="M250 101l2-26M250 101l-26 4" />
      <path d="M270 150a70 70 0 0 1-120 49" />
      <path d="M150 199l-2 26M150 199l26-4" />
      <circle cx="200" cy="150" r="22" className="fill-primary/30" />
      <rect x="40" y="130" width="52" height="40" rx="10" />
      <rect x="308" y="130" width="52" height="40" rx="10" />
    </>
  ),
};
