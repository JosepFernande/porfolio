---
name: Josep Fernández Ortega — Portfolio
description: Warm paper, ink and a single ember accent, set like an engineer's broadsheet.
colors:
  ember: "#b3400c"
  ember-deep: "#8f3209"
  ember-night: "#ff8a57"
  ember-night-hover: "#ffa57f"
  on-ember: "#ffffff"
  on-ember-night: "#13110f"
  paper: "#f3efe7"
  paper-sheet: "#faf7f1"
  paper-white: "#fffdf8"
  night: "#13110f"
  night-sheet: "#1c1916"
  ink-panel: "#1b1713"
  ink-panel-text: "#f2ede4"
  rule-light: "#d8d0c2"
  rule-dark: "#37322c"
  text-muted: "#4a433b"
  text-muted-night: "#bdb3a2"
  text-secondary-night: "#aaa194"
typography:
  display:
    fontFamily: "Instrument Serif, Georgia, serif"
    fontSize: "6rem"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Instrument Serif, Georgia, serif"
    fontSize: "4.5rem"
    fontWeight: 400
    lineHeight: 0.98
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Instrument Serif, Georgia, serif"
    fontSize: "3rem"
    fontWeight: 400
    lineHeight: 1.05
  body:
    fontFamily: "Host Grotesk, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  body-sm:
    fontFamily: "Host Grotesk, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1rem
    letterSpacing: "0.08em"
rounded:
  none: "0px"
  hairline: "2px"
  soft: "3px"
  max: "4px"
spacing:
  chip-y: "4px"
  chip-x: "10px"
  button-y: "12px"
  button-x: "24px"
  gutter: "24px"
  gutter-md: "40px"
  section: "80px"
  section-md: "112px"
components:
  button-primary:
    backgroundColor: "{colors.ember}"
    textColor: "{colors.on-ember}"
    rounded: "{rounded.hairline}"
    padding: "12px 24px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.ember-deep}"
  button-ghost:
    textColor: "{colors.night}"
    rounded: "{rounded.hairline}"
    padding: "12px 24px"
    height: "44px"
  button-ghost-hover:
    backgroundColor: "{colors.ink-panel}"
    textColor: "{colors.paper}"
  chip:
    textColor: "{colors.text-muted}"
    typography: "{typography.label}"
    rounded: "{rounded.hairline}"
    padding: "4px 10px"
  chip-accent:
    textColor: "{colors.ember}"
    typography: "{typography.label}"
    rounded: "{rounded.hairline}"
    padding: "4px 10px"
  card-form:
    backgroundColor: "{colors.paper-white}"
    rounded: "{rounded.none}"
    padding: "32px"
  diagram-panel:
    backgroundColor: "{colors.ink-panel}"
    textColor: "{colors.ember-night}"
    rounded: "{rounded.none}"
  navbar:
    backgroundColor: "{colors.paper}"
    height: "64px"
---

# Design System: Josep Fernández Ortega — Portfolio

## Overview

**Creative North Star: "The Engineer's Broadsheet"**

The portfolio is set like a serious newspaper written by an engineer. Large editorial serif headlines carry the voice; small uppercase mono labels carry the index, the metadata and the technical facts. Content is organized the way a broadsheet organizes stories: numbered sections, hairline rules between columns, a 12-column grid that lets a headline sit on the left while its standfirst sits on the right. Nothing floats; everything is set.

The page is warm paper and ink with exactly one accent, Ember. Ember is used the way an editor uses red ink: to mark the index number, the accent word in a headline, the primary action and the case-study numerals. Diagrams are printed on a dark ink panel, like figures plates in a technical supplement, and are always abstract: they explain architecture, never show screenshots.

This system explicitly rejects the generic SaaS look: no gradients, no glassmorphism cards, no large rounded corners, no soft diffuse shadows, no floating pastel blobs. Depth comes from rules and tone, not from elevation.

**Key Characteristics:**
- Editorial serif display (Instrument Serif, weight 400, tight tracking) against a neutral grotesk body.
- Mono uppercase labels for indexes, tags and metadata.
- One accent only, Ember, switching value between light and dark themes.
- Square geometry: radii collapse to a hairline (0–4px).
- Flat surfaces separated by 1px rules; no ambient shadows.
- Numbered sections and case studies on a 12-column grid.

## Colors

A warm, low-chroma paper-and-ink palette with a single burnt-orange accent that does all the signalling.

### Primary
- **Ember** (#b3400c, light theme; exposed as `--primary`): primary buttons, section index labels, the italic accent word in headlines, case-study numerals, accent chips, focus rings and active nav state.
- **Ember Deep** (#8f3209): hover state of Ember on light paper.
- **Ember Night** (#ff8a57, dark theme `--primary`; hover #ffa57f): the same role on night surfaces and on the ink diagram panel. Text on it is Night (#13110f), never white.

### Neutral
- **Paper** (#f3efe7): page background in light theme.
- **Paper Sheet** (#faf7f1) and **Paper White** (#fffdf8): raised sheets such as the contact form and social links.
- **Night** (#13110f) and **Night Sheet** (#1c1916): page background and sheets in dark theme.
- **Ink Panel** (#1b1713, text #f2ede4): the plate behind abstract diagrams, in both themes.
- **Rules** (#d8d0c2 light, #37322c dark): every hairline divider, card border and chip border.
- **Muted text** (#4a433b light, #bdb3a2 dark): standfirsts, descriptions, secondary copy.

The Tailwind `slate` and `gray` scales are overridden with this warm ramp (`--color-slate-50` #f8f5ef through `--color-slate-950` #13110f), so neutral utilities always land on paper tones.

### Named Rules
**The Red Ink Rule.** Ember is the only accent. If a second hue appears anywhere outside the developer-icon logos, it is a bug.

**The Token, Not Hex Rule.** Accent surfaces use `bg-primary` with `text-on-primary`; never hardcode Ember or white, because both flip with `.dark`.

## Typography

**Display Font:** Instrument Serif (Georgia fallback), weight 400 only, `font-synthesis: none`. It gives the headlines the voice of an editorial page.
**Body Font:** Host Grotesk (system-ui fallback). Neutral and legible; it never competes with the serif.
**Label/Mono Font:** JetBrains Mono (ui-monospace fallback). Used for indexes, tags, chips and technical metadata.

### Hierarchy
- **Display** (400, 6rem at xl, 4.5rem md, 3.75rem base; line-height 0.95; -0.02em): the hero name only.
- **Headline** (400, 4.5rem at lg, 3.75rem md, 3rem base; line-height 0.98; -0.02em): section `h2`, with an optional italic Ember accent word.
- **Title** (400 serif, 3rem md / 2.25rem base; line-height 1.05): case-study titles. Case numerals use the serif at 4.5rem in Ember.
- **Body** (400, 1.125rem md / 1rem base; line-height 1.625; max ~42rem): bios, standfirsts, case-study prose. `body-sm` (0.875rem) for dense grids.
- **Label** (JetBrains Mono, 0.75rem, 0.08em tracking, uppercase; class `.ed-label`): section tags, indexes, metadata keys.

### Named Rules
**The Two Voices Rule.** The serif speaks, the mono annotates. Body grotesk carries prose and never takes on display or label duty.

## Layout

- **Container:** 1200px max width (`max-w-300`), centered, with 24px gutters (40px from md).
- **Grid:** 12 columns from `lg` (1024px). Section headers split 7/5 (headline / standfirst); the hero splits 7/5 (copy / portrait); case studies split 5/7 (numeral + diagram / prose).
- **Section rhythm:** each section is separated by a 1px top rule and padded 80px vertically (112px from md).
- **Breakpoints:** Tailwind defaults: sm 640px, md 768px, lg 1024px, xl 1280px (full nav appears at xl; below it the drawer).
- **Density:** generous; vertical gaps of 24–56px between blocks, 8–12px inside chip rows.
- No horizontal scroll down to 320px.

## Elevation & Depth

Flat. Depth is expressed with hairline rules and tonal steps (Paper → Paper Sheet → Ink Panel), not with shadows. Every Tailwind shadow token is overridden to a 1px bottom hairline or transparent.

**Shadow Vocabulary:**
- `0 1px 0 rgba(27, 23, 19, 0.06)` (`shadow-sm`): the only visible shadow, a printed underline.
- `0 1px 0 rgba(27, 23, 19, 0.08)` (`shadow-md` and up): same hairline, slightly firmer.

The sticky navbar uses a translucent Paper (90%) with backdrop blur and a bottom rule; that is the only blur in the system.

**The Offset Frame Rule.** When something needs to feel lifted (the hero portrait), use a 1px Ember outline offset 16px behind it, never a shadow.

## Shapes

Square and editorial. Every Tailwind radius collapses to a hairline: 0px (xs), 2px (sm through lg), 3px (xl, 2xl), 4px (3xl, 4xl). Buttons and chips use 2px; sheets and diagram panels are fully square. Borders are always 1px, except the first case study, which is opened by a 2px ink rule like the top of a newspaper column. Short 40px Ember rules (`h-px w-10`) sit between an index number and its label.

## Components

### Buttons
Flat printed blocks, confident and quiet.
- **Primary (`.ed-btn`):** Ember fill and border, `on-primary` text, 600 weight at 0.9375rem, 2px radius, 12px × 24px padding, 44px minimum height. Hover: Ember Deep and a 2px lift (250ms, smooth-out ease). Active: back to rest.
- **Ghost (`.ed-btn-ghost`):** transparent with a 1px `currentColor` outline. Hover inverts to an ink fill with Paper text (in dark: Paper fill with Night text) plus the 2px lift.
- **Compact variant:** navbar CV button at 40px height, 8px × 16px, 0.875rem.

### Chips
Hairline-boxed mono tags.
- **Chip (`.ed-chip`):** 1px Rule border, JetBrains Mono 0.75rem, muted text, 4px × 10px, 2px radius.
- **Accent chip (`.ed-chip-accent`):** Ember border and text; marks status badges such as "NDA" or "Own product".

### Sheets and Inputs
- **Form sheet:** Paper White (Night Sheet in dark), 1px Rule border, square, 24–32px padding.
- **Inputs:** labels in 0.875rem semibold muted text that turn Ember on `focus-within`; icons follow the same color shift. Errors are stated in text, never by color alone.
- **Link tiles** (social links): Paper White sheet, 1px Rule border, 2px radius; border turns Ember on hover.

### Navigation
A broadsheet masthead: sticky, 64px tall, translucent Paper with a bottom rule. Wordmark in the serif at 1.875rem with an Ember mark; the role in a mono label. Eight destinations grouped into five items with two dropdowns (Track record, Profile) at xl; below xl, a focus-trapped drawer. Active state uses `aria-current` plus Ember.

### Section Header (signature)
Mono Ember label (`01 ── Expertise`), serif headline with an italic Ember accent word, and a muted standfirst in the right 5 columns. Every section opens with it.

### Case Study Row (signature)
A ruled 12-column row: serif Ember numeral and an accent chip above an abstract diagram on the Ink Panel (4:3), then the serif title and a 2-column grid of Context / Challenge / Approach / Impact, each opened by a hairline rule, closed by a row of chips. The diagram scales 1.03 on row hover.

### Project Index (`/proyectos`)
The catalogue page reads as a supplement, not as another home section. It opens with a masthead: a mono label row (section tag left, project counts right) over a 2px ink rule, then an oversized serif `h1` (up to 8rem) with an italic Ember accent and the standfirst offset to the right columns. Below, entries sit in a two-column ruled grid (one column under md): a 16:9 diagram, a mono Ember index and status chip, the serif title, the context as body copy, the impact behind a 2px Ember left rule, and challenge and approach folded into a native `<details>` disclosure (mono label with a plus that turns 45° when open). The home shows only `featured` case studies as full rows and links here.

### Diagram Panel (`CaseVisual`)
Abstract SVG diagrams on Ink Panel, stroked in Ember Night at 2px, round caps. Always carries `role="img"` and a descriptive label. Never a screenshot.

## Do's and Don'ts

### Do:
- **Do** open every section with the Section Header: mono Ember index label, serif headline, optional italic Ember accent word.
- **Do** separate content with 1px Rule hairlines (#d8d0c2 light, #37322c dark) instead of cards with shadows.
- **Do** use `bg-primary` + `text-on-primary` for accent fills so both themes stay correct.
- **Do** keep radii at 0–4px; buttons and chips at 2px.
- **Do** use JetBrains Mono uppercase labels (0.75rem, 0.08em) for metadata, indexes and tags.
- **Do** animate with the motion tokens (`--duration-fast` 250ms, `--duration-very-slow` 500ms, `--ease-smooth-out`) and keep the `prefers-reduced-motion` override intact.

### Don't:
- **Don't** use gradients, glassmorphism, large rounded corners or soft diffuse shadows: no generic SaaS look.
- **Don't** introduce a second accent color; Ember is the only one.
- **Don't** set body copy in the serif or headlines in the grotesk.
- **Don't** use bold serif weights; Instrument Serif stays at 400.
- **Don't** put white text on Ember Night; dark theme uses Night (#13110f) as `on-primary`.
- **Don't** replace abstract diagrams with screenshots or stock imagery.
