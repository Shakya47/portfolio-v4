web application/stitch/projects/8908702729687201583/screens/9b1525c295824c0b92f3a3c9dc45bd6b
# Product Requirements Document (PRD) & Engineering Brief
**Project:** Saurabh Shakya — Personal Engineering Monograph & Interactive Portfolio  
**Domain:** `saurabhshakya.dev`  
**Document Version:** 1.0.0  
**Status:** Approved for Implementation  
**Target Audience:** Engineering managers, senior technical peers, product design teams, open-source collaborators  

---

## 1. Executive Summary & Vision

### 1.1 Intent
A responsive, minimalist, and intellectually stimulating engineering portfolio for **Saurabh Shakya** (`saurabhshakya.dev`). The website rejects standard SaaS and tech-portfolio clichés (no headshots, no animated skill percentage bars, no badge grids, no aggressive "Hire Me" popups) in favor of an **editorial, architectural monograph aesthetic** fused with **kinetic, meditative WebGL physics**.

### 1.2 Core Ethos & Voice
- **Tone:** Grounded, curious, honest, and technically disciplined. Avoids self-aggrandizing labels ("10x engineer", "visionary architect", "master of distributed systems"). Positions Saurabh as an experienced (~5 YOE), observant engineer who loves browser internals, writes clean code, cares deeply about UX, and is constantly learning.
- **Aesthetic Pillars:**
  1. *James Turrell Light Installations:* Volumetric ambient light, aperture horizons, chromatic caustics, and meditative optical gradients.
  2. *Teenage Engineering Hardware:* Crisp monospaced index identifiers, hairline telemetry borders, tactile button feedback, and functional metadata placement.
  3. *Architectural & Editorial Monographs:* High editorial type hierarchy (Cormorant Garamond / EB Garamond), deliberate negative space, and disciplined layout rhythm.

---

## 2. Technical Stack & Architecture

| Layer | Specification / Technology | Rationale |
| :--- | :--- | :--- |
| **Markup & Layout** | Semantic HTML5, Tailwind CSS | Modular design-token enforcement, ultra-lean DOM footprint. |
| **Typography** | Cormorant Garamond / EB Garamond (Serif), JetBrains Mono (Monospace), Inter / Geist (Sans-serif utility) | Balance between high editorial prose and hardware precision. |
| **Graphics & Shader** | WebGL 1.0 / GLSL Fragment Shader on full-page `<canvas>` | High-performance (60 FPS) procedural caustic simulation with zero heavy JS graphics dependencies. |
| **Motion & Scroll** | Vanilla JS `IntersectionObserver`, CSS custom properties (`--mouse-x`, `--mouse-y`), and delta-velocity scroll telemetry | Lightweight, hardware-accelerated animations with low CPU overhead. |
| **Accessibility** | WCAG 2.1 AA, strict `prefers-reduced-motion` fallbacks, minimum 44×44px touch targets | Ensures accessibility without degrading visual fidelity. |

---

## 3. Design System & Visual Tokens

### 3.1 Color Palette
- **Canvas Base (`surface`):** Deep Obsidian `#060709` / `#121316` (void black with warm undertone)
- **Primary Typography:** Platinum `#ECEFF4` / Crisp Cream `#F5F6F8`
- **Secondary / Meta Typography:** Muted Ash `#6E717A` / Slate `#8E929E`
- **Primary Caustic Accent:** Warm Amber `#E0A86B` (refractive focal illumination)
- **Secondary Dispersion Accent:** Spectral Cyan `#598CAD` / Lunar Ice `#93C5FD`
- **Telemetry & Status Indicator:** Phosphor Emerald `#34D399` (subtle pulse)
- **Structural Dividers:** 0.5px Hairline `#1B1E26` / `#232732`
- **Overlay:** 2.5–3% monochromatic film grain texture for tangible materiality

### 3.2 Typography Hierarchy
- **Display Headlines:** 48px–72px, Serif (Cormorant Garamond), tracking `-0.02em`, font-weight `400` with selective italics for cadence.
- **Section Headers:** 18px–24px, Monospace uppercase (`01 // SELECTED WORKS`), tracking `0.15em`, font-weight `500`.
- **Project Titles:** 24px–32px, Serif or Semi-bold Display, crisp hover transition.
- **Technical Metadata / Code:** 12px–13px, Monospace (JetBrains Mono), line-height `1.5`, opacity `0.75`.
- **Body & Narratives:** 15px–17px, Sans/Serif blend, generous line-height (`1.65`).

---

## 4. Detailed Functional Specifications

### 4.1 Global Layer: Persistent WebGL Optical Canvas
- **Placement:** Fixed background (`position: fixed; inset: 0; z-index: 0; pointer-events: none;`).
- **GLSL Shading Behavior:**
  - Procedural Simplex noise + caustic refraction equation.
  - Optical horizon slit radiating warm amber (`#E0A86B`) caustics and spectral cyan (`#598CAD`) dispersion fringes.
  - **Interactivity:** Tracks normalized mouse coordinates (`u_mouse`) with smooth interpolation damping, creating a subtle gravitational lens effect on cursor movement.
  - **Scroll coupling:** Shader time/phase subtly accelerates or shifts hue density with page scroll velocity.

### 4.2 Section 00: Full-Viewport Editorial Hero (`100dvh`)
- **Corner Anchors (Telemetry):**
  - *Top-Left:* `SAURABH SHAKYA` (tracking `0.25em`).
  - *Top-Right:* Location & Status: `BLR • 12.97° N` + pulsing phosphor emerald dot (`#34D399`).
  - *Bottom-Left:* Experience index: `SOFTWARE ENGINEER / STILL LEARNING / ~5 YOE`.
  - *Bottom-Right:* Navigation cue: `SCROLL TO EXPLORE ↓` with scroll percentage counter.
- **Centerpiece Editorial:**
  - Headline: *"Building for the web, learning as I go, curious about how things work."*
  - Narrative: A concise, human summary of Saurabh’s focus: browser internals, clean client state, zero-fat UI primitives, and practical engineering.
  - Quick Actions: Secondary-bordered buttons for *"Explore Projects"* and *"Try Pip-It-Up Sandbox"*.

### 4.3 Section 01: Selected Works & Experiments (Catalog & Interactive Bench)
- **Categorization Filter:** Monospace pill tabs (`ALL WORKS`, `RUNTIME PRIMITIVES`, `ENTERPRISE`, `LOCAL-FIRST`) that filter entries with smooth opacity and height transitions.
- **Projects Matrix:**
  1. **Pip-It-Up (`@pip-it-up/core`):**
     - *Role:* Author / Open-Source Developer.
     - *Description:* Zero-overhead utility to float arbitrary React components or DOM nodes in the native Document Picture-in-Picture window. Handles state retention, style cloning via MutationObserver, and viewport sync.
     - *Stack:* TypeScript, React 18/19, Document PiP API, ResizeObserver.
     - *Artifact:* Live interactive mini sandbox embedded on the page (Task Monitor with draggable/popout simulation).
  2. **Lender Price Engine:**
     - *Role:* Frontend Systems Engineer (via Liftoff LLC for Fortune 10 / JPMorgan Chase ecosystems).
     - *Description:* Reworked data transformation pipeline across Angular and Kotlin, speeding up evaluation turnaround times on 13,000 grouped mortgage rules from 9 minutes to under 1 minute.
     - *Stack:* Angular OnPush, Kotlin, Spring Boot, Fractional Indexing.
  3. **Phox Health Logistics:**
     - *Role:* Frontend Engineer.
     - *Description:* Real-time dispatch and pharmacy routing web app. Monorepo migration (Nx), offline-resilient state via Zustand, and Service Worker background synchronization.
     - *Stack:* React, Nx Monorepo, Zustand, Service Workers.
  4. **Unfold-MDX & Note-It-Down:**
     - *Role:* Personal Technical Tooling.
     - *Description:* Technical writing environment with sentence-level step diffing and a floating scratchpad Chrome extension featuring client-side Web Crypto AES-GCM encryption.
     - *Stack:* Web Crypto API, MDX AST Parser, Chrome Extension API, IndexedDB.

### 4.4 Section 02: Stack, Tools & Philosophy
- **Two-Column Asymmetric Matrix:**
  - *Left Column (Disciplines & Runtimes):* Categorized lists clearly demarcating what Saurabh regularly uses vs. what he is actively exploring:
    - *Interface & Web Runtimes:* TypeScript, React, Angular (OnPush), Tailwind CSS.
    - *Exploring & Learning:* WebGL/GLSL shaders, Canvas 2D, Rust tooling.
    - *Backend & Persistence:* Kotlin/Java VM, Spring Boot, Node.js, SQLite, PostgreSQL.
  - *Right Column (Career Chronicle):* Honest, timeline-based museum placard:
    - **Liftoff LLC** (Dec 2023 – Present): Software Engineer — Enterprise mortgage computation UI, Angular/Kotlin optimizations, bundle size shaving.
    - **Neetable Technologies** (Jan 2023 – Oct 2023): Software Engineer — Nx monorepo consolidation, dynamic sitemap indexing engines.
    - **Accenture** (Jun 2021 – Oct 2022): Application Development Associate — Cross-browser UI regression mitigation, Lighthouse accessibility auditing.
    - **BNP Paribas** (Jan 2020 – Jun 2020): Software Engineering Intern — Interactive step-by-step onboarding walkthroughs for risk-assessment tools.

### 4.5 Section 03: Colophon & Transmission Portal
- **Direct Contact Module:**
  - Primary Action: One-click email button for `hello@saurabhshakya.dev` / `saurabhshakya.dev@gmail.com`.
  - Secondary Action: Tactile "Copy Address" button with 2-second inline visual feedback ("COPIED TO CLIPBOARD").
  - Response Guarantee: `Typical reply within 24–48 hours • Open to distributed teams & compelling initiatives`.
- **Understated Registry Links:** Monospace text links with subtle arrow hover states: `GitHub ↗`, `LinkedIn ↗`, `Resume ↗`.
- **Hardware Colophon:** Real-time UTC / BLR clock, Bangalore coordinates, and edition stamp (`© 2025 Saurabh Shakya`).

---

## 5. Non-Functional & Performance Requirements

1. **Lighthouse Performance Score:** $\ge 95$ across Performance, Accessibility, Best Practices, and SEO.
2. **First Contentful Paint (FCP):** $< 0.9\text{s}$ on standard 4G connections.
3. **Shader Efficiency:** Frame rate target of locked 60 FPS on desktop and throttled rendering loop (30 FPS or render-on-demand) on battery-saving / mobile profiles.
4. **Responsive Breakpoints:**
   - Desktop: $1280\text{px} - 1440\text{px}+$ (48px side padding)
   - Tablet: $768\text{px} - 1024\text{px}$ (32px side padding)
   - Mobile: $360\text{px} - 430\text{px}$ (20px side padding, single-column reflow, zero horizontal scroll).
5. **No Clutter Guarantee:** Zero third-party tracker scripts, zero cookie banners, zero popups.

---

## 6. Implementation Milestones

- [x] **Milestone 1:** Visual Direction & Spatial Explorations (Dark/Light analysis, Turrell light study).
- [x] **Milestone 2:** Full-Page WebGL Caustic Shader integration and kinetic scroll layer.
- [x] **Milestone 3:** Copy refinement and tone calibration (grounded, honest engineering voice).
- [ ] **Milestone 4:** Final responsive breakpoint tuning, cross-browser touch testing, and production deployment on `saurabhshakya.dev`.
