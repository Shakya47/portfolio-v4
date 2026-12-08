---
name: Obsidian Monograph
colors:
  surface: '#121316'
  surface-dim: '#121316'
  surface-bright: '#38393c'
  surface-container-lowest: '#0d0e11'
  surface-container-low: '#1a1c1e'
  surface-container: '#1e2022'
  surface-container-high: '#292a2d'
  surface-container-highest: '#343537'
  on-surface: '#e3e2e5'
  on-surface-variant: '#d4c4b5'
  inverse-surface: '#e3e2e5'
  inverse-on-surface: '#2f3033'
  outline: '#9d8e81'
  outline-variant: '#50453a'
  surface-tint: '#f6bb7d'
  primary: '#fec384'
  on-primary: '#482900'
  primary-container: '#e0a86b'
  on-primary-container: '#633c07'
  inverse-primary: '#815520'
  secondary: '#9acdf0'
  on-secondary: '#00344c'
  secondary-container: '#114e6c'
  on-secondary-container: '#8cbfe2'
  tertiary: '#4fe7ab'
  on-tertiary: '#003825'
  tertiary-container: '#24ca91'
  on-tertiary-container: '#004f36'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffdcbb'
  primary-fixed-dim: '#f6bb7d'
  on-primary-fixed: '#2b1700'
  on-primary-fixed-variant: '#653e09'
  secondary-fixed: '#c7e7ff'
  secondary-fixed-dim: '#9acdf0'
  on-secondary-fixed: '#001e2e'
  on-secondary-fixed-variant: '#0d4c6a'
  tertiary-fixed: '#68fcbf'
  tertiary-fixed-dim: '#45dfa4'
  on-tertiary-fixed: '#002114'
  on-tertiary-fixed-variant: '#005137'
  background: '#121316'
  on-background: '#e3e2e5'
  surface-variant: '#343537'
  platinum: '#ECEFF4'
  ash-muted: '#6E717A'
  border-hairline: '#1B1E26'
  surface-elevated: '#0D0F14'
typography:
  display-xl:
    fontFamily: EB Garamond
    fontSize: 56px
    fontWeight: '400'
    lineHeight: 64px
    letterSpacing: -0.02em
  display-xl-mobile:
    fontFamily: EB Garamond
    fontSize: 36px
    fontWeight: '400'
    lineHeight: 44px
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: EB Garamond
    fontSize: 40px
    fontWeight: '400'
    lineHeight: 48px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: EB Garamond
    fontSize: 28px
    fontWeight: '400'
    lineHeight: 36px
    letterSpacing: 0em
  headline-md:
    fontFamily: EB Garamond
    fontSize: 28px
    fontWeight: '400'
    lineHeight: 36px
  title-sm:
    fontFamily: EB Garamond
    fontSize: 22px
    fontWeight: '400'
    lineHeight: 28px
  body-lg:
    fontFamily: EB Garamond
    fontSize: 19px
    fontWeight: '400'
    lineHeight: 30px
  body-md:
    fontFamily: EB Garamond
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 26px
  telemetry-lg:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: '500'
    lineHeight: 18px
    letterSpacing: 0.06em
  telemetry-sm:
    fontFamily: JetBrains Mono
    fontSize: 11px
    fontWeight: '400'
    lineHeight: 16px
    letterSpacing: 0.08em
  caption:
    fontFamily: JetBrains Mono
    fontSize: 10px
    fontWeight: '400'
    lineHeight: 14px
    letterSpacing: 0.1em
spacing:
  gutter: 1.5rem
  gutter-desktop: 2.5rem
  margin: 1.25rem
  margin-desktop: 4rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 2rem
  space-xl: 4rem
---

## Brand & Style

This design system translates the personal engineering archive into an architectural monograph rendered in pure light and technical instrumentation. It draws tension between the ethereal perceptual shifts of James Turrell's sky-spaces and the hyper-rationalist industrial precision of Teenage Engineering hardware interfaces.

The aesthetic rejects standard SaaS tropes, generic cards, and loud saturated gradient blobs. Instead, the interface relies on deliberate negative space, razor-thin structural armatures, monospaced telemetry, and warm caustic light accents bleeding out of a pitch-black obsidian void. The user experience evokes handling high-end industrial lab equipment combined with browsing an avant-garde architectural journal.

## Colors

The palette operates in absolute low-key tonal ranges, mimicking darkroom environments and optical test benches:

- **Canvas & Surfaces:** The default backdrop is Deep Obsidian (`#060709`), with subtle elevated structural layers stepping up to `#0D0F14`.
- **Text & Telemetry:** Platinum (`#ECEFF4`) provides high-legibility crisp foreground readouts. Muted Ash (`#6E717A`) is designated for secondary metadata, index markings, and contextual hardware labels.
- **Accents:** Warm Amber (`#E0A86B`) acts as the primary caustic bloom—representing focused light and active states. Spectral Cyan (`#598CAD`) provides a secondary cool balance for analytical data tags. Phosphor Emerald (`#34D399`) is strictly reserved for live signals, system telemetry, and operational status indicators.
- **Armature:** Structural grid boundaries use Hairline Border (`#1B1E26`) to define architectural planes without cluttering the perceptual void.

## Typography

Typographic hierarchy relies on the stark contrast between literary classical serif type and utilitarian monospaced glyphs:

- **Editorial Body & Headlines (EB Garamond):** Used for essay titles, project narratives, philosophy, and high-impact editorial moments. It provides quiet gravitas and academic depth.
- **Instrument Telemetry & Labels (JetBrains Mono):** Used for metadata, technical specifications, project dates, status logs, indices, and UI actions. All monospaced labels must be rendered with positive letter-spacing and uppercase casing when acting as indices.

## Layout & Spacing

The layout is structured around an asymmetrical editorial grid with stark horizontal and vertical partitions:

- **Grid Architecture:** Desktop views operate on a 12-column framework bounded by `margin-desktop`, bisected by `0.5px` vertical hairline markers. Mobile collapses to a single continuous stream anchored by `margin`.
- **Rhythm & Proportions:** Vertical flow alternates between dense machine metadata blocks and vast expanses of void space (`space-xl` and higher).
- **Hairline Dividers:** Structural divisions between sections never use drop shadows or rounded cards. They rely strictly on continuous 0.5px borders (`border-hairline`) that extend edge-to-edge across the column margins.

## Elevation & Depth

Spatial layering is flat, crisp, and perceptual rather than skeuomorphic:

- **Turrell Caustics:** Depth is achieved via localized, ultra-diffused atmospheric glow layers rather than dropshadows. Interactive focal points emit a soft, wide-radius Warm Amber or Spectral Cyan light bleed (`blur(60px)` to `blur(100px)` at 8–15% opacity).
- **Hairline Boundaries:** Surface boundaries rely exclusively on crisp 0.5px solid lines in `#1B1E26`. Overlapping panels never cast dark drop shadows; they clip against one another like precision-machined aluminum sheets.
- **Tactile Grain:** An SVG or CSS-rendered micro-grain noise overlay with an opacity of 2.5% rests on top of the root viewport to temper raw digital flat black and simulate photographic emulsion.

## Shapes

The design system adheres to absolute sharp geometry (`roundedness: 0`). 

No rounded corners, soft pills, or organic radii are permitted. Every surface, button, badge, input field, and visual container terminates in strict 90-degree orthogonal intersections, reinforcing the aesthetic of precision industrial hardware and printed monographs.

## Components

### Buttons & Interactive Triggers
- **Primary:** Sharp rectangles with a 0.5px border of `#E0A86B`, text in `telemetry-sm` uppercase JetBrains Mono. Hover triggers an inverted fill of `#E0A86B` with `#060709` text.
- **Ghost / Hardware Action:** Frameless or bounded by `#1B1E26`, accompanied by an index prefix (e.g., `[ 01 / VIEW_SOURCE ]`). Text shifts to `#ECEFF4` on hover with a faint Warm Amber caustic bloom behind the element.

### Status Indicators & Badges
- **Status Dot:** A 6px sharp square in Phosphor Emerald (`#34D399`) with a 4px soft glow aura (`box-shadow: 0 0 8px #34D39988`), paired with real-time UTC or uptime telemetry in `caption`.
- **Technical Tags / Chips:** Flat rectangular blocks with a 0.5px `#1B1E26` border, `#0D0F14` background, and `telemetry-sm` typography colored in Muted Ash or Spectral Cyan.

### Project & Archive Rows (Non-Card Containers)
- Discard traditional drop-shadow cards. Use continuous horizontal monograph strips separated by 0.5px `#1B1E26` borders.
- Left column displays project timestamp, category, and telemetry index; center column carries the EB Garamond editorial project title; right column features system stack specs in JetBrains Mono.
- Hover state illuminates the strip background to `#0D0F14` and triggers an amber accent on the headline.

### Input Fields & Terminal Consoles
- Seamless single-line inputs with bottom-only 0.5px hairlines. Active focus shifts the bottom line to `#E0A86B` accompanied by a blinking block cursor (`▋`).
- Integrated monospace command lines for keyboard-driven navigation across the portfolio archive.

### Image & Media Windows
- Framed with 0.5px `#1B1E26` borders. Imagery is desaturated by default (15–25% saturation) with high contrast, returning to full chromatic fidelity on hover, simulating backlit optical film slides.