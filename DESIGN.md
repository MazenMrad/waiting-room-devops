---
name: Waiting Room
description: A calm, self-service queue desk for visitors and staff
colors:
  night-desk: "#0b1020"
  dusk-glow: "#1b2650"
  panel-slate: "#151c33"
  sunken-slate: "#0f1730"
  edge-slate: "#2a3657"
  edge-hover: "#3a4a75"
  pill-surface: "#202a4a"
  paper-white: "#f2f5ff"
  quiet-lavender: "#b2bdda"
  signal-periwinkle: "#93aeff"
  signal-ink: "#0b1020"
  call-green: "#86efac"
  alert-rose: "#fca5a5"
typography:
  display:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 6vw, 3.75rem)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.04em"
  title:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: 1.6
  body:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 500
    lineHeight: 1.6
  label:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 700
    lineHeight: 1.6
    letterSpacing: "0.06em"
  small:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 700
    lineHeight: 1.6
  caption:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.6
  ticket-min:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 800
    lineHeight: 1.1
  ticket-max:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.75rem"
    fontWeight: 800
    lineHeight: 1.1
  now-serving:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 800
    lineHeight: 1.2
rounded:
  sm: "10px"
  md: "12px"
  lg: "16px"
  pill: "999px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "20px"
  xl: "24px"
  2xl: "32px"
  3xl: "36px"
components:
  button-primary:
    backgroundColor: "{colors.signal-periwinkle}"
    textColor: "{colors.signal-ink}"
    rounded: "{rounded.sm}"
    padding: "12px 16px"
  button-primary-hover:
    backgroundColor: "#b4c6ff"
    textColor: "{colors.signal-ink}"
    rounded: "{rounded.sm}"
    padding: "12px 16px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.paper-white}"
    rounded: "{rounded.sm}"
    padding: "12px 16px"
  card:
    backgroundColor: "{colors.panel-slate}"
    textColor: "{colors.paper-white}"
    rounded: "{rounded.lg}"
    padding: "24px"
  pill:
    backgroundColor: "#202a4a"
    textColor: "{colors.quiet-lavender}"
    rounded: "{rounded.pill}"
    padding: "4px 10px"
  pill-live:
    backgroundColor: "rgba(134, 239, 172, 0.14)"
    textColor: "{colors.call-green}"
    rounded: "{rounded.pill}"
    padding: "4px 10px"
---

# Design System: Waiting Room

## Overview

**Creative North Star: "Quiet civic desk"**

A waiting room should behave like a well-run public desk: calm, legible, and procedural without feeling cold. The interface gives every visitor the same three facts — ticket, position, wait — and gives the desk one clear action. Nothing competes with those facts.

The visual world is a dark, layered slate with a single periwinkle signal. Color is information, not atmosphere: periwinkle marks the primary action and the ticket code, green means the queue is active, rose means something failed. Radii are small, borders are full, and depth comes from one soft ambient shadow rather than decoration.

**Key Characteristics:**
- Dark slate surfaces with one rare accent
- Tabular numerals for every queue number
- Full borders, small radii, no one-sided accents
- One authored motion on the ticket card; reduced-motion alternative respects it

## Colors

A cool slate neutral range carries the page; a single periwinkle signal is used sparingly.

### Primary
- **Signal Periwinkle** (`#93AEEF`): Primary button fill, ticket code, links and code samples. It appears on at most one element per card.

### Neutral
- **Night Desk** (`#0B1020`): Page background and the ink on the primary button.
- **Panel Slate** (`#151C33`): Card surfaces.
- **Sunken Slate** (`#0F1730`): Ticket and queue rows; lower than the card surface.
- **Edge Slate** (`#2A3657`): Full borders on cards, rows, and ghost buttons.
- **Paper White** (`#F2F5FF`): Headings, body copy, and strong numerals.
- **Quiet Lavender** (`#b2bdda`): Secondary text, labels, and inactive pills.

### Status
- **Call Green** (`#86EFAC`): Live queue and active status pills.
- **Alert Rose** (`#FCA5A5`): Error banner and retry control.

### Named Rules
**The One Voice Rule.** Periwinkle is the only action color. It never becomes a background for body text and never appears twice in one card.

**The Status Rule.** Green and rose describe system state only. They are never used for decoration.

## Typography

**Display and Body Font:** Bricolage Grotesque (self-hosted, with system sans fallback)

**Character.** A slightly editorial grotesque with enough character to feel authored, but quiet enough for a desk screen. Heavy display weight, light body weight, no extra lettering tricks.

### Hierarchy
- **Display** (800, `clamp(2.5rem, 6vw, 3.75rem)`, 1.05, -0.04em): Page name only.
- **Title** (700, 1.125rem): Card headings.
- **Body** (500, 15px, 1.6): Descriptions, max 62ch.
- **Label** (700, 0.6875rem, 0.06em, uppercase): Metadata keys inside the ticket.

### Named Rules
**The Tabular Rule.** Every number that changes — position, wait, queue order, time — uses `font-variant-numeric: tabular-nums`.

## Layout

A centered 1000px container. One intro block, then a two-column grid that collapses to one column below 600px. Cards align to the top of the grid, not to equal height. Gaps: 20px between cards, 20px inside cards between header, content, and action. Page padding is 72px 24px on desktop and 48px 16px on mobile.

## Elevation & Depth

One ambient shadow on cards only (`0 18px 40px -26px rgba(0, 0, 0, 0.85)`). Depth inside a card comes from tonal layering against the sunken surface, not from more shadows.

### Named Rules
**The Flat-By-Default Rule.** Rows, pills, and the ticket panel have no shadow. Only cards lift.

## Shapes

Small radii: 10px for buttons, 12px for the ticket and queue rows, 16px for cards, full pill for status chips. Borders are always full and 1px. No one-sided borders or inset color bars.

## Components

### Buttons
- **Shape:** 10px radius, 12px 16px padding.
- **Primary:** Periwinkle fill, Night Desk text. Hover lifts to a lighter periwinkle; active moves 1px down.
- **Ghost:** Transparent with Edge Slate border, Paper White text; hover fills with a slightly lighter slate.
- **Focus:** 2px periwinkle outline with 3px offset.
- **Disabled:** 50% opacity, no pointer action.

### Status Pills
- **Style:** Full pill, 4px 10px, 0.75rem bold.
- **State:** Neutral lavender when idle, green tint when the queue is live.

### Cards
- **Corner Style:** 16px.
- **Background:** Panel Slate with a full Edge Slate border.
- **Shadow Strategy:** Ambient card shadow only.
- **Internal Padding:** 24px (20px on mobile).

### Ticket Panel
- **Style:** Sunken Slate, 12px radius, full border.
- **Signature:** Large tabular periwinkle code that animates in once with an 8px rise; no animation under reduced motion.

## Do's and Don'ts

### Do:
- **Do** keep one accent per card.
- **Do** use tabular numerals for every changing number.
- **Do** preserve visible keyboard focus on every control.

### Don't:
- **Don't** add a kicker or eyebrow above the page heading.
- **Don't** use gradient text, glass decoration, or one-sided accent borders.
- **Don't** introduce a second action color.
