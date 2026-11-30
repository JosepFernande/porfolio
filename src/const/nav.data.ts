/**
 * Single source of truth for the main navigation.
 * Entry order MUST match the section order on the page: the scroll spy in
 * Navbar relies on it to decide which section is "current".
 */
/** Keys under Navbar.items in messages/*.json. */
export type NavItemKey =
  | "inicio"
  | "habilidades"
  | "certificaciones"
  | "experiencia"
  | "caseStudies"
  | "workflow"
  | "ai"
  | "contacto";

interface NavLeaf {
  readonly sectionId: string;
  readonly i18nKey: NavItemKey;
}

export type NavEntryConfig =
  | ({ readonly type: "link" } & NavLeaf)
  | {
      readonly type: "group";
      readonly groupKey: "profile" | "method";
      readonly children: readonly NavLeaf[];
    };

export const NAV_ENTRIES: readonly NavEntryConfig[] = [
  { type: "link", sectionId: "inicio", i18nKey: "inicio" },
  {
    type: "group",
    groupKey: "profile",
    children: [
      { sectionId: "habilidades", i18nKey: "habilidades" },
      { sectionId: "certificaciones", i18nKey: "certificaciones" },
      { sectionId: "experiencia", i18nKey: "experiencia" },
    ],
  },
  { type: "link", sectionId: "case-studies", i18nKey: "caseStudies" },
  {
    type: "group",
    groupKey: "method",
    children: [
      { sectionId: "workflow", i18nKey: "workflow" },
      { sectionId: "ia", i18nKey: "ai" },
    ],
  },
  { type: "link", sectionId: "contacto", i18nKey: "contacto" },
];

export const SECTION_IDS: readonly string[] = NAV_ENTRIES.flatMap((entry) =>
  entry.type === "link"
    ? [entry.sectionId]
    : entry.children.map((child) => child.sectionId),
);

/** Translated entry handed to the desktop nav and the mobile drawer. */
export interface NavItem {
  readonly href: string;
  readonly label: string;
}

export type ResolvedNavEntry =
  | ({ readonly type: "link" } & NavItem)
  | {
      readonly type: "group";
      readonly key: string;
      readonly label: string;
      readonly items: readonly NavItem[];
    };

export const NAV_FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background-light dark:focus-visible:ring-offset-background-dark";
