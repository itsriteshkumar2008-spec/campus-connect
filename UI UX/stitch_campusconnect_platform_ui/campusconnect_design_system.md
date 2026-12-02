---
name: "CampusConnect Design System"
description: "A clean, modern light-mode design system for CampusConnect, a university event discovery and registration platform built on an 8px grid."
---

## Overview

CampusConnect is a modern, approachable university event discovery and registration platform built for students. The visual language pairs a crisp light-slate canvas (`#F8FAFC`) and high-contrast dark navy typography (`#111827`) with vibrant Violet (`#6D5EF8`) actions, Emerald Green (`#10B981`) confirmation states, and Coral (`#F97360`) capacity alerts. Every layout prioritizes scannability, generous breathing room, and clear action hierarchy.

## Colors

The palette is strictly light-mode, anchored by the user-specified brand and semantic tokens:

- **Brand Violet (`#6D5EF8`)**: Primary interactive color for buttons, active navigation indicators, and focus rings.
- **Background (`#F8FAFC`) & Surface (`#FFFFFF`)**: Light slate page canvas with crisp white elevated cards.
- **Dark Navy (`#111827`) & Slate (`#475569`)**: Primary and secondary text hierarchy.
- **Emerald Green (`#10B981`)**: Registration confirmation, active "Registered" badges, and success feedback.
- **Coral (`#F97360`)**: Capacity warnings and "Registration is full" alerts.

```yaml
colors:
  brand-violet: "#6D5EF8"
  brand-violet-hover: "#5543DF"
  primary-tint: "#F3EEFF"
  on-primary-tint: "#3C22C7"
  slate-bg: "#F8FAFC"
  navy-text: "#111827"
  slate-text: "#475569"
  emerald-success: "#10B981"
  success-tint: "#ECFDF5"
  on-success-tint: "#065F46"
  coral-danger: "#F97360"
  danger-tint: "#FFF1EE"
  on-danger-tint: "#9A2B1C"
  outline: "#E2E8F0"
  outline-strong: "#CBD5E1"
  disabled-bg: "#E2E8F0"
  on-disabled-bg: "#475569"
  light:
    primary: "#6D5EF8"
    on-primary: "#FFFFFF"
    background: "#F8FAFC"
    on-background: "#111827"
    surface: "#FFFFFF"
    on-surface: "#111827"
    surface-container: "#F1F5F9"
    on-surface-container: "#475569"
    surface-variant: "#F8FAFC"
    on-surface-variant: "#475569"
```

## Typography

CampusConnect pairs **Red Hat Text** for clear, geometric display and section headings with **Instrument Sans** for highly legible body copy, metadata, and UI controls. **Source Code Pro** is reserved for tabular timestamps, seat counts, and confirmation IDs.

```yaml
typography:
  display-lg:
    fontFamily: "Red Hat Text"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.75px
  display-lg-mobile:
    fontFamily: "Red Hat Text"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Red Hat Text"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.5px
  headline-md:
    fontFamily: "Red Hat Text"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.25px
  title-lg:
    fontFamily: "Red Hat Text"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.25px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.25px
  mono-md:
    fontFamily: "Source Code Pro"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
```

## Layout & Spacing

The application uses a centered, max-width container (`1200px`) on desktop with a responsive 12-column CSS Grid that collapses cleanly from 3 columns on desktop (`lg:grid-cols-3`) to 2 columns on tablet (`md:grid-cols-2`) and 1 column on mobile (`grid-cols-1`). Every margin, padding, and gap adheres strictly to the **8px grid** (`8px`, `16px`, `24px`, `32px`).

```yaml
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  page-margin: 24px
```

## Elevation & Depth

CampusConnect uses **crisp low-contrast outlines** (`1px solid #E2E8F0`) paired with subtle, diffused ambient shadows on interactive cards (`0 1px 3px rgba(17, 24, 39, 0.05)`) rather than heavy drop shadows or glassmorphism. Cards sit on `#FFFFFF` above the `#F8FAFC` page background for clear separation without visual clutter.

## Shapes

Corner radii follow a disciplined two-tier system: **12px (`rounded-md`)** for all cards and major containers, **8px (`rounded`)** for buttons, search inputs, and alert banners, and **9999px (`rounded-full`)** for category filter chips, status pills, and user avatars.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  full: 9999px
```

## Motion & Micro-interaction

Interactions are crisp and immediate. Hover and focus transitions on buttons, filter chips, and event cards animate color, border, and subtle `translateY(-2px)` lift over `150ms` using `ease-out`. Nothing loops or animates layout properties.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone**: Friendly, clear, and campus-native—direct without corporate jargon.
- **Capitalisation**: Sentence case for descriptions and helpers; title case for event titles, navigation links, and primary action buttons.
- **Action Labels**: Specific verb-led labels (`View Details →`, `Register Now`, `Go to My Registrations`).
- **Dates & Counts**: Consistent short month format (`Apr 12, 2025` or `12 Nov`) and explicit seat counts (`8 seats left`) with `tabular-nums`.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Breadcrumb** → `@components/breadcrumb.html` — `breadcrumb-standard`, `breadcrumb-with-icon`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Searchbar** → `@components/searchbar.html` — `searchbar-standard`, `searchbar-with-suggestions`
