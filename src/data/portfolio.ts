export interface ProjectItem {
  id: string;
  category: 'open-source' | 'professional';
  categoryLabel: string;
  badge: string;
  title: string;
  packageName?: string;
  role: string;
  narrative: string;
  stack: string[];
  metrics?: { label: string; value: string };
  href: string;
  githubUrl?: string;
  npmUrl?: string;
  npmLabel?: string;
  storeUrl?: string;
  siteUrl?: string;
  video?: { src: string; poster: string; caption: string; credit?: string };
  hasSandbox?: boolean;
}

export interface CareerItem {
  company: string;
  location: string;
  role: string;
  period: string;
  current?: boolean;
  highlights: string[];
}

export interface ContributionItem {
  date: string;
  title: string;
  summary: string;
  tags: string[];
  kind: 'article' | 'oss';
  url: string;
}

export interface StackCategory {
  title: string;
  tagline: string;
  colorClass: string;
  accentClass: string;
  skills: { name: string; tag: string }[];
}

export const selectedProjects: ProjectItem[] = [
  {
    id: "pip-it-up",
    category: "open-source",
    categoryLabel: "OPEN SOURCE",
    badge: "OPEN SOURCE",
    title: "Pip-It-Up",
    packageName: "@pip-it-up/core",
    role: "Author / Open-Source Developer",
    narrative: "A zero-overhead utility to float arbitrary React components or DOM nodes into the native Document Picture-in-Picture window. Handles DOM state retention, style cloning via MutationObserver, and viewport sync without heavy wrappers.",
    stack: ["TypeScript", "React 18 / 19", "Document PiP API", "ResizeObserver", "MutationObserver"],
    metrics: { label: "Zero-overhead state retention", value: "PERSISTENT DOM STATE" },
    href: "/work/pip-it-up",
    githubUrl: "https://github.com/Shakya47/pip-it-up",
    npmUrl: "https://www.npmjs.com/package/@pip-it-up/core",
    siteUrl: "https://pipitup.dev",
    video: { src: "/videos/pip-it-up-demo.mp4", poster: "/videos/pip-it-up-poster.webp", caption: "Pip-It-Up in 55 seconds", credit: "Music: Sascha Ende, ende.app (CC BY 4.0)" },
    hasSandbox: true
  },
  {
    id: "unfold-mdx",
    category: "open-source",
    categoryLabel: "OPEN SOURCE",
    badge: "OPEN SOURCE",
    title: "Unfold-MDX",
    packageName: "@unfold-mdx/react",
    role: "Author / Open-Source Developer",
    narrative: "A progressive-disclosure library for technical explanations in React + MDX. Readers step through depth tiers while sentence-level diffing and Shiki-highlighted code lines show exactly what changed, in place, without accordions or modals.",
    stack: ["TypeScript", "React", "MDX", "Sentence-level Diffing", "Shiki"],
    metrics: { label: "Headless, themeable", value: "SENTENCE-LEVEL DIFFING" },
    href: "/work/unfold-mdx",
    githubUrl: "https://github.com/Shakya47/unfold-mdx",
    npmUrl: "https://www.npmjs.com/package/@unfold-mdx/react"
  },
  {
    id: "note-it-down",
    category: "open-source",
    categoryLabel: "OPEN SOURCE",
    badge: "CHROME EXTENSION",
    title: "Note It Down",
    role: "Author / Open-Source Developer",
    narrative: "A note-taking Chrome extension with a floating Picture-in-Picture editor, powered by my own library Pip-It-Up, and a phone app. Notes sync between devices through a Cloudflare Worker you own, end-to-end encrypted: the server only ever stores a locked blob it cannot read.",
    stack: ["Chrome Extension (MV3)", "Pip-It-Up", "Web Crypto (AES-GCM)", "Cloudflare Workers", "IndexedDB"],
    metrics: { label: "Zero-account sync", value: "E2E ENCRYPTED · AES-GCM-256" },
    href: "/work/note-it-down",
    githubUrl: "https://github.com/Shakya47/note-it-down",
    storeUrl: "https://chromewebstore.google.com/detail/mjehcejdcfanadklffmdifdmpdacfmie",
    video: { src: "/videos/note-it-down-demo.mp4", poster: "/videos/note-it-down-poster.webp", caption: "Note It Down in 47 seconds", credit: "Music: Sascha Ende, ende.app (CC BY 4.0)" }
  }
];

export const stackCategories: StackCategory[] = [
  {
    title: "Frontend & Web",
    tagline: "Comfortable building daily with predictable patterns",
    colorClass: "text-[#E0A86B]",
    accentClass: "bg-[#E0A86B]",
    skills: [
      { name: "TypeScript & React (18/19)", tag: "open-source" },
      { name: "Angular (OnPush & Signals)", tag: "professional" },
      { name: "Tailwind CSS & Semantic HTML5", tag: "open-source" },
      { name: "Document Picture-in-Picture API", tag: "open-source" },
      { name: "DOM APIs & MutationObserver", tag: "open-source" }
    ]
  },
  {
    title: "Exploring & Learning",
    tagline: "Curious, tinkering, and steadily deepening understanding",
    colorClass: "text-[#598CAD]",
    accentClass: "bg-[#598CAD]",
    skills: [
      { name: "WebGL 1.0 & GLSL Fragment Shaders", tag: "open-source" },
      { name: "Canvas 2D & Procedural Rendering", tag: "open-source" },
      { name: "Rust Tooling & CLI Utilities", tag: "open-source" },
      { name: "Web Workers & Parallel Compute", tag: "open-source" },
      { name: "WebAssembly", tag: "open-source" },
      { name: "AI Engineering (LLM APIs, RAG & Agents)", tag: "open-source" }
    ]
  },
  {
    title: "Backend & Data",
    tagline: "Practical microservices, state design & data integrity",
    colorClass: "text-[#34D399]",
    accentClass: "bg-[#34D399]",
    skills: [
      { name: "Kotlin & Java VM (Spring Boot)", tag: "professional" },
      { name: "Node.js & Modular Services", tag: "professional" },
      { name: "Fractional Indexing & Reorder Logic", tag: "professional" },
      { name: "SQLite, PostgreSQL & IndexedDB", tag: "open-source" },
      { name: "Web Crypto API (AES-GCM / HKDF)", tag: "open-source" }
    ]
  }
];

export const careerChronicle: CareerItem[] = [
  {
    company: "Liftoff LLC",
    location: "Bengaluru, India",
    role: "Software Engineer",
    period: "Dec 2023 – Present",
    current: true,
    highlights: [
      "Led frontend architecture and performance optimization for a cloud-native lending platform serving top-5 US banks, owning end-to-end delivery across UI, API design, and production debugging.",
      "Re-architected a critical pricing engine pipeline across Angular and Kotlin APIs, cutting response time by 89% (9 min to ~1 min) and payload size from 240 MB to ~3 MB, eliminating UI freezes and enabling real-time data exploration.",
      "Built Concession Management, a pricing-exception approval workflow, end-to-end across 3 repositories using Angular, TypeScript, Kotlin, Spring Boot, Java, and MongoDB, delivering 18 REST API endpoints for the approver queue, multi-round negotiation, document upload, and bulk approvals.",
      "Designed role-based access control (RBAC) with tier-based approval rules that prevent self-approval, enforced by one shared authorization check across all read and write paths with automated tests that fail the build on any mismatch; fixed 4 pricing-accuracy defects, including one that saved the wrong negotiated amount.",
      "Drove a 48% reduction in bundle size and improved rendering performance by optimizing Angular change detection, introducing route-level lazy loading, and adding component-level memoization."
    ]
  },
  {
    company: "Neetable Technologies",
    location: "Bengaluru, India",
    role: "Software Engineer",
    period: "Jan 2023 – Oct 2023",
    highlights: [
      "Consolidated multiple standalone React repositories into a unified Nx monorepo with shared design tokens and common type contracts.",
      "Replaced sprawling Context trees and prop drilling with focused Zustand stores, reducing redundant re-renders across client dashboards.",
      "Engineered Service Worker background synchronization and dynamic sitemap indexing engines using Node.js."
    ]
  },
  {
    company: "Accenture",
    location: "Bengaluru, India",
    role: "Application Development Associate",
    period: "Jun 2021 – Oct 2022",
    highlights: [
      "Mitigated cross-browser UI glitches, Safari flex quirks, and keyboard focus accessibility bugs across high-traffic client portals.",
      "Assisted in configuring automated Lighthouse and accessibility audits into CI/CD pipelines to catch performance regressions early."
    ]
  },
  {
    company: "BNP Paribas",
    location: "Mumbai, India",
    role: "Software Engineering Intern",
    period: "Jan 2020 – Jun 2020",
    highlights: [
      "Developed step-by-step interactive onboarding walkthrough flows in React for internal risk-assessment tooling.",
      "Authored and maintained comprehensive unit tests using Jest and React Testing Library before production releases."
    ]
  }
];

export const contributions: ContributionItem[] = [
  {
    date: "JUN 2026",
    title: "unfold-mdx (@unfold-mdx/react) — Progressive-depth prose & code explanations for React & MDX",
    summary: "Sentence-level diffing, inline code line highlights, and interactive diagram step sync.",
    tags: ["OSS", "npm", "Project"],
    kind: "oss",
    url: "/work/unfold-mdx"
  },
  {
    date: "JUL 2023",
    title: "Designing a Server-Blind Sync Layer using WebCrypto APIs (HKDF & HMAC-SHA256)",
    summary: "Step-by-step sequence flow, HKDF key splitting, and Cloudflare Worker compare-and-swap validation.",
    tags: ["Article", "Cryptography"],
    kind: "article",
    url: "/work/zero-knowledge-sync"
  },
  {
    date: "AUG 2023",
    title: "Building a Framework-Agnostic PiP Core with ResizeObserver & MutationObserver",
    summary: "How @pip-it-up/core clones live stylesheets, preserves DOM state, and sizes Document PiP windows.",
    tags: ["Article", "DOM APIs"],
    kind: "article",
    url: "/work/pip-it-up#technical-deep-dive"
  },
  {
    date: "NOV 2023",
    title: "pip-it-up (@pip-it-up/core & @pip-it-up/react) — Document Picture-in-Picture library",
    summary: "Zero-overhead React & vanilla JS utility for floating interactive DOM nodes.",
    tags: ["OSS", "npm", "Project"],
    kind: "oss",
    url: "/work/pip-it-up"
  },
  {
    date: "OCT 2023",
    title: "note-it-down — Floating always-on-top text editor Chrome Extension powered by Document PiP",
    summary: "MV3 extension + PWA with AES-GCM-256 local encryption and zero-account edge sync.",
    tags: ["OSS", "Project"],
    kind: "oss",
    url: "/work/note-it-down"
  },
  {
    date: "JUN 2023",
    title: "Migrating Enterprise React Repositories into an Nx Monorepo",
    summary: "Consolidating 3 React apps with shared design tokens, Zustand stores, and Service Worker push sync.",
    tags: ["Article", "Architecture"],
    kind: "article",
    url: "/work/phox-health"
  }
];

export const socialLinks = [
  { id: "github", label: "GitHub", href: "https://github.com/shakya47" },
  { id: "linkedin", label: "LinkedIn", href: "https://linkedin.com/in/shakya47" },
  { id: "x", label: "X (Twitter)", href: "https://x.com/escape_shakya" },
] as const;

export const personalInfo = {
  name: "Saurabh Shakya",
  domain: "saurabhshakya.dev",
  title: "Software Engineer",
  experienceTag: "~5 YOE",
  emailPrimary: "hello@saurabhshakya.dev",
  emailSecondary: "saurabhshakya.dev@gmail.com",
  github: "https://github.com/shakya47",
  linkedin: "https://linkedin.com/in/shakya47",
  x: "https://x.com/escape_shakya",
  resume: "/Saurabh_Shakya_Resume.pdf",
  copyright: "© 2026 Saurabh Shakya"
};
