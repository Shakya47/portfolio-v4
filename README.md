# Saurabh Shakya — Portfolio (v4)

Personal developer portfolio and technical monograph built with **Astro 7**, **React 19**, **Tailwind CSS v4**, and **WebGL**, featuring interactive demos powered by my open-source libraries [`@pip-it-up/react`](https://www.npmjs.com/package/@pip-it-up/react) and [`@unfold-mdx/react`](https://www.npmjs.com/package/@unfold-mdx/react).

## Features

- **System / Light / Dark Theme Engine**: FOUC-free theme resolution (`SYS` / `LIGHT` / `DARK`) persisted in `localStorage` and synced across Astro view transitions (`ClientRouter`), with adaptive WebGL caustics, film-grain texture, frosted reactive surfaces, and Shiki themes (`vitesse-dark` / `vitesse-light`).
- **Interactive WebGL Caustic Canvas**: Custom GLSL fragment shader ([WebGLCanvas.astro](src/components/WebGLCanvas.astro)) with cursor wake trails, scroll parallax, and smooth dark/light color interpolation.
- **Live Open-Source Demos**:
  - **Pip-It-Up**: Floating notepad widget ([PipItUpDemo.tsx](src/components/PipItUpDemo.tsx)) using Document Picture-in-Picture on desktop and a draggable in-page fallback panel on mobile/tablets.
  - **Unfold-MDX**: Progressive-disclosure prose + synchronized SVG architecture diagram walkthroughs ([UnfoldCardDemo.tsx](src/components/UnfoldCardDemo.tsx), [UnfoldLiveDemo.tsx](src/components/UnfoldLiveDemo.tsx), and `src/components/walkthroughs/`).
- **Responsive & Adaptive Layout**:
  - Desktop (`>= 1024px`): Full-width horizontal layouts with expanded live demos and side-by-side prose + diagram walkthroughs.
  - Tablet & Mobile (`< 1024px`): Collapsible demos by default, stacked walkthroughs (`< 768px`), compact 2-row header, and a 2-row/1-row faded preview with **View More** in the Writing section.
- **Deep-Dive Case Studies (`/work/*`)**: Dedicated technical write-ups with frosted reading surfaces and step-by-step `unfold-mdx` diagram walkthroughs.

## Tech Stack

- **Framework**: Astro 7 (`@astrojs/react`, `@astrojs/mdx`, `@astrojs/sitemap`)
- **UI & Styling**: React 19, Tailwind CSS v4, CSS Custom Properties
- **Interactive Libraries**: `@pip-it-up/react`, `@unfold-mdx/react`, `shiki`, `lucide-react`

## Getting Started

Requires Node.js 22.12 or newer (see the `engines` field in `package.json`).
```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build static site for production
pnpm build

# Preview production build
pnpm preview
```

## Project Structure

```text
src/
├── components/
│   ├── walkthroughs/         # Interactive Unfold-MDX prose + SVG diagram walkthroughs
│   ├── EditorialHero.astro
│   ├── SelectedWorks.astro
│   ├── WritingArticles.astro
│   ├── StackPhilosophy.astro # Experience timeline
│   ├── ColophonTransmission.astro
│   ├── WaypointsNav.astro
│   ├── ThemeSwitch.astro
│   ├── WebGLCanvas.astro
│   ├── PipItUpDemo.tsx
│   ├── UnfoldCardDemo.tsx
│   └── UnfoldLiveDemo.tsx
├── data/
│   └── portfolio.ts          # Projects, writing logs, career history, social links
├── layouts/
│   └── Layout.astro          # FOUC-free theme script, WebGL canvas, reactive surface controller
├── pages/
│   ├── index.astro
│   └── work/                 # Case studies & technical articles
└── styles/
    ├── global.css            # Theme tokens, reactive surfaces, light-mode adaptive rules
    └── unfold-theme.css      # Scoped Unfold-MDX light/dark & mobile responsive styles
```
