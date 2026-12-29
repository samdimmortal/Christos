---
name: "Uppsala Bostad"
description: "A crisp, minimal Scandinavian apartment rental design system inspired by high-contrast card surfaces, subtle tonal header bars, and effortless scannability."
---

## Overview

Uppsala Bostad is a modern, calm, and trustworthy apartment rental platform for Uppsala, Sweden. Inspired by crisp, high-contrast card interfaces, it pairs pure white content cards with subtle warm-grey header bands, hairline borders, and decisive near-black pill actions. The visual language prioritizes clarity, generous breathing room, and transparent rental information—making it effortless for prospective tenants to browse Uppsala localities, inspect apartments, review terms and conditions, and get in touch.

## Colors

The palette uses a high-contrast monochrome ink and pure-surface system. Near-black primary actions and typography sit cleanly against crisp white cards and soft neutral containers, keeping apartment photography and key rental figures as the natural focal points.

- **Primary:** High-contrast near-black used for primary pill CTAs, active navigation states, and key emphasis.
- **Surface & Containers:** Pure white (`surface-container-lowest`) for primary cards, paired with subtle neutral grey (`surface-container-low` and `surface-container`) for card header bands, locality filters, and page backgrounds.
- **Outline Variant:** Hairline neutral borders that define card boundaries without heavy drop shadows.

```yaml
colors:
  light:
    primary: "#000000"
    on-primary: "#FFFFFF"
    primary-container: "#1B1B1E"
    on-primary-container: "#858387"
    secondary: "#5F5E5F"
    on-secondary: "#FFFFFF"
    secondary-container: "#E5E1E3"
    on-secondary-container: "#656465"
    tertiary: "#000000"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#1D1B16"
    on-tertiary-container: "#88837C"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FDF8F8"
    on-background: "#1C1B1C"
    surface: "#FDF8F8"
    surface-dim: "#DDD9D9"
    surface-bright: "#FDF8F8"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F7F3F2"
    surface-container: "#F1EDED"
    surface-container-high: "#EBE7E7"
    surface-container-highest: "#E5E2E1"
    on-surface: "#1C1B1C"
    surface-variant: "#E4E1E7"
    on-surface-variant: "#47464B"
    outline: "#77767B"
    outline-variant: "#C8C5CB"
    inverse-surface: "#313030"
    inverse-on-surface: "#F4F0EF"
    inverse-primary: "#C8C5CA"
    shadow: "#000000"
    scrim: "#000000"
  dark:
    primary: "#C8C5CA"
    on-primary: "#303033"
    primary-container: "#18181B"
    on-primary-container: "#828184"
    secondary: "#C9C6C7"
    on-secondary: "#313031"
    secondary-container: "#474648"
    on-secondary-container: "#B7B4B6"
    tertiary: "#CBC6BD"
    on-tertiary: "#33302A"
    tertiary-container: "#1A1813"
    on-tertiary-container: "#85817A"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#141313"
    on-background: "#E5E2E1"
    surface: "#141313"
    surface-dim: "#141313"
    surface-bright: "#3A3939"
    surface-container-lowest: "#0E0E0E"
    surface-container-low: "#1C1B1C"
    surface-container: "#201F20"
    surface-container-high: "#2B2A2A"
    surface-container-highest: "#353435"
    on-surface: "#E5E2E1"
    surface-variant: "#47464B"
    on-surface-variant: "#C8C5CB"
    outline: "#919095"
    outline-variant: "#47464B"
    inverse-surface: "#E5E2E1"
    inverse-on-surface: "#313030"
    inverse-primary: "#5F5E61"
    shadow: "#000000"
    scrim: "#000000"
```

## Typography

A clean, modern geometric and neo-grotesque pairing. **Wix Madefor Display** gives headings crisp architectural character, **Instrument Sans** keeps body copy, locality descriptions, and rental terms effortlessly legible, and **Spline Sans Mono** handles structured figures such as apartment IDs and SEK/month rates where tabular alignment matters.

```yaml
typography:
  display-lg:
    fontFamily: "Wix Madefor Display"
    fontSize: 44px
    fontWeight: 600
    lineHeight: 50px
    letterSpacing: -0.75px
  display-lg-mobile:
    fontFamily: "Wix Madefor Display"
    fontSize: 30px
    fontWeight: 600
    lineHeight: 36px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Wix Madefor Display"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: -0.5px
  headline-md:
    fontFamily: "Wix Madefor Display"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.25px
  headline-sm:
    fontFamily: "Wix Madefor Display"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: -0.15px
  title-lg:
    fontFamily: "Instrument Sans"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: -0.1px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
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
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0.2px
  mono-md:
    fontFamily: "Spline Sans Mono"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
```

## Layout & Spacing

The layout uses a responsive **Fixed-Max-Width Grid** (max 1200px) on desktop and a fluid single-column grid on mobile and tablet. A strict 4px/8px spacing scale keeps card padding, section gaps, and inline controls aligned.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 56px
  page-margin: 24px
```

## Elevation & Depth

Visual hierarchy relies on **Low-contrast outlines** and **Tonal layers** rather than heavy drop shadows. Primary cards sit on `surface-container-lowest` (`#FFFFFF`) framed by a 1px `outline-variant` hairline border, with an optional `surface-container-low` (`#F7F3F2`) top header band to separate metadata from the card body—mirroring the clean task-card aesthetic.

## Shapes

Generous, friendly rounded corners soften the minimal monochrome palette. Cards use `lg` (`16px`) or `xl` (`20px`) corners, inner thumbnails and nested panels step down to `md` (`12px`), and primary action buttons and filter chips use `full` (`9999px`) pill geometry.

```yaml
rounded:
  sm: 6px
  DEFAULT: 10px
  md: 12px
  lg: 16px
  xl: 20px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp and understated. Hover and filter transitions respond immediately within 150ms, while accordion disclosures and modal sheets ease smoothly into view. Nothing loops or moves purely for decoration.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Clear, transparent, and welcoming—never pushy or filled with real-estate clichés.
- **Capitalisation:** Sentence case across all headings, locality tags, buttons, and terms.
- **Terminology:** Use "Apartment", "Locality", "Monthly rent", "Terms & conditions", and "Book a viewing".
- **Numbers & units:** Express rent in `SEK / mo` (e.g., `12,800 SEK/mo`), size in `m²`, and rooms in Scandinavian format (`2 rok`, `3 rok`, `1 rok`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Accordion** → `@components/accordion.html` — `accordion-single`, `accordion-group`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
