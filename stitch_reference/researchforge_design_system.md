---
name: "ResearchForge — Minimal AI Research Chat"
description: "A calm, understated, forest-green and deep-charcoal design system for ResearchForge, a minimal AI research chat application."
---

## Overview

ResearchForge is a minimal, editorial-inspired AI research chat assistant. Its visual language is calm, focused, and mature—built around deep charcoal canvases, forest-green surfaces, warm off-white typography, and sage-green accents.

The application has **only three pages**: **Home**, **Research Chat**, and **Settings**. It avoids SaaS dashboard clutter, activity charts, neon colors, gradients, glassmorphism, glowing effects, and decorative illustrations.

### Do's and Don'ts
- **Do** use ONLY the defined Sage Green (`#9CAF80`), Moss Green (`#628764`), Forest Green (`#2B5748`), Deep Charcoal (`#263338`), Warm Off-white (`#F3F2EA`), Muted Text (`#C1C9B9`), and Subtle Border (`#46564F`) palette.
- **Do** prioritize whitespace, typography, readability, and a narrow, unobtrusive sidebar in Research Chat.
- **Do** use thin `1px` subtle borders (`#46564F`) and restrained corner radii (`6px`–`8px`) with no heavy shadows.
- **Don't** use navy blue, bright teal, neon colors, gradients, glassmorphism, glowing effects, large dashboard statistics, complicated cards, or unnecessary animations.

## Colors

The interface uses a dark earthy palette anchored by **Deep Charcoal** (`#263338`) for the main background and **Forest Green** (`#2B5748`) for the sidebar and secondary surfaces. **Sage Green** (`#9CAF80`) highlights primary buttons (paired with dark Deep Charcoal text) and active navigation, while **Moss Green** (`#628764`) supports secondary actions.

```yaml
colors:
  sage-green: "#9CAF80"
  moss-green: "#628764"
  forest-green: "#2B5748"
  deep-charcoal: "#263338"
  warm-off-white: "#F3F2EA"
  muted-text: "#C1C9B9"
  subtle-border: "#46564F"
  primary: "#9CAF80"
  on-primary: "#263338"
  secondary: "#628764"
  on-secondary: "#151414"
  surface: "#263338"
  on-surface: "#F3F2EA"
  on-surface-variant: "#C1C9B9"
  surface-container: "#2B5748"
  on-surface-container: "#F3F2EA"
  surface-container-high: "#324147"
  on-surface-container-high: "#F3F2EA"
  outline: "#46564F"
  outline-variant: "#628764"
```

## Typography

**Inter** provides clean, editorial legibility for headings, chat messages, and structured research reports. **JetBrains Mono** is used sparingly for API URLs, version numbers, and citation indices.

Icons: Lucide line icons (`stroke-width="1.75"`)

```yaml
typography:
  display-lg:
    fontFamily: "Inter"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 44px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Inter"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Inter"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Inter"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: -0.15px
  title-md:
    fontFamily: "Inter"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Inter"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
  mono-sm:
    fontFamily: "JetBrains Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
```

## Layout & Spacing

Spacious, comfortable reading widths (`max-width: 768px` for Home and Research Chat threads; `max-width: 720px` for Settings) paired with a narrow `224px` Forest Green sidebar on Research Chat and Settings.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 24px
```

## Elevation & Depth

Flat tonal surfaces (`#263338` Deep Charcoal canvas, `#2B5748` Forest Green sidebar/panels, `#324147` subtle charcoal message bubbles) separated by thin `1px` borders (`#46564F`). Shadows and blurs are omitted.

## Shapes

Restrained corner radii (`6px` to `8px`) for inputs, buttons, and message containers.

```yaml
rounded:
  sm: 6px
  DEFAULT: 8px
  md: 8px
  lg: 10px
  full: 9999px
```

## Motion & Micro-interaction

Minimal `120ms` color and border transitions on hover and focus states. No decorative animations.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
```

## Voice & Content Strategy

- **Tone:** Calm, editorial, and concise.
- **Status Messages:** Simple textual indicators (`Planning research`, `Searching sources`, `Writing report`, `Evaluating report`, `Connected`, `Disconnected`).
- **Decisions:** Explicit `APPROVE` or `REVISE` labels.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Table** → `@components/table.html` — `table-standard`, `table-interactive`, `table-selectable`
