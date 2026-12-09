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

export const selectedProjects: ProjectItem[] = [
  {
    id: "pip-it-up",
    category: "open-source",
    categoryLabel: "OPEN SOURCE",
    badge: "OPEN SOURCE",
    title: "Pip-It-Up",
    packageName: "@pip-it-up/core",
    role: "Author / Open-Source Developer",
    narrative: "A small library that floats any React component or DOM node into Chrome's Document Picture-in-Picture window. It clones your page styles as they change and keeps React state alive when the window pops out.",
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
    narrative: "Progressive-disclosure explanations for React and MDX. Readers step through depth levels while sentence diffs and Shiki-highlighted lines show what changed right in place.",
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
    narrative: "A note-taking Chrome extension with a floating Picture-in-Picture editor powered by Pip-It-Up, paired with an installable phone app. Notes encrypt on your device before syncing through a Cloudflare Worker you own.",
    stack: ["Chrome Extension (MV3)", "Pip-It-Up", "Web Crypto (AES-GCM)", "Cloudflare Workers", "IndexedDB"],
    metrics: { label: "Zero-account sync", value: "E2E ENCRYPTED · AES-GCM-256" },
    href: "/work/note-it-down",
    githubUrl: "https://github.com/Shakya47/note-it-down",
    storeUrl: "https://chromewebstore.google.com/detail/mjehcejdcfanadklffmdifdmpdacfmie",
    video: { src: "/videos/note-it-down-demo.mp4", poster: "/videos/note-it-down-poster.webp", caption: "Note It Down in 47 seconds", credit: "Music: Sascha Ende, ende.app (CC BY 4.0)" }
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
      "Authored and maintained unit tests using Jest and React Testing Library before production releases."
    ]
  }
];

export const contributions: ContributionItem[] = [
  {
    date: "DEC 2026",
    title: "unfold-mdx (@unfold-mdx/react): Progressive-depth prose & code for React and MDX",
    summary: "Sentence-level diffing and Shiki line highlights that update in place as you step deeper.",
    tags: ["OSS", "npm", "Project"],
    kind: "oss",
    url: "/work/unfold-mdx"
  },
  {
    date: "NOV 2026",
    title: "Designing a Server-Blind Sync Layer using WebCrypto APIs (HKDF & HMAC-SHA256)",
    summary: "How HKDF key splitting and Cloudflare Worker compare-and-swap writes keep note sync private.",
    tags: ["Article", "Cryptography"],
    kind: "article",
    url: "/work/zero-knowledge-sync"
  },
  {
    date: "OCT 2026",
    title: "note-it-down: Floating text editor Chrome Extension powered by Document PiP",
    summary: "MV3 extension and phone PWA with AES-GCM-256 local encryption and zero-account sync.",
    tags: ["OSS", "Project"],
    kind: "oss",
    url: "/work/note-it-down"
  },
  {
    date: "SEP 2026",
    title: "Building a Framework-Agnostic PiP Core with ResizeObserver & MutationObserver",
    summary: "How @pip-it-up/core clones live stylesheets and preserves DOM state across window handoffs.",
    tags: ["Article", "DOM APIs"],
    kind: "article",
    url: "/work/pip-it-up#technical-deep-dive"
  },
  {
    date: "AUG 2026",
    title: "pip-it-up (@pip-it-up/core & @pip-it-up/react): Document Picture-in-Picture library",
    summary: "Lightweight React and vanilla JS wrapper for floating interactive DOM nodes.",
    tags: ["OSS", "npm", "Project"],
    kind: "oss",
    url: "/work/pip-it-up"
  },
  {
    date: "JUN 2026",
    title: "Migrating Enterprise React Repositories into an Nx Monorepo",
    summary: "Merging 3 React apps with shared UI tokens, Zustand stores, and Service Worker push sync.",
    tags: ["Article", "Architecture"],
    kind: "article",
    url: "/work/phox-health"
  }
];

export const socialLinks = [
  { id: "github", label: "GitHub", href: "https://github.com/shakya47" },
  { id: "linkedin", label: "LinkedIn", href: "https://linkedin.com/in/shakya47" },
  { id: "x", label: "X (Twitter)", href: "https://x.com/esc_shakya" },
] as const;

export const personalInfo = {
  name: "Saurabh Shakya",
  domain: "saurabhshakya.dev",
  title: "Software Engineer",
  emailPrimary: "hello@saurabhshakya.dev",
  emailSecondary: "saurabhshakya.dev@gmail.com",
  github: "https://github.com/shakya47",
  linkedin: "https://linkedin.com/in/shakya47",
  x: "https://x.com/esc_shakya",
  copyright: `© ${new Date().getFullYear()} Saurabh Shakya`
};
