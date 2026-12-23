<div align="center">
  <img src="./public/images/arun-logo.png" alt="Arun (অরুণ) Logo" width="84" height="84" />
  <h1>Arun (অরুণ) — Official Website</h1>
  <p><strong>Bangla Typing, Reimagined.</strong></p>
  <p>
    Official multi-page web platform for <strong>Arun (অরুণ)</strong>, a lightweight, privacy-first Bengali typing application for Windows 10 &amp; Windows 11 built natively in Rust and GPUI.
  </p>
  <p>
    <a href="https://arunkeyboard.vercel.app/"><strong>Live Website → arunkeyboard.vercel.app</strong></a>
    &nbsp;•&nbsp;
    <a href="https://github.com/SudipMHX/arun-keyboard"><strong>Desktop App Repository</strong></a>
    &nbsp;•&nbsp;
    <a href="https://arunkeyboard.vercel.app/documentation"><strong>Documentation</strong></a>
    &nbsp;•&nbsp;
    <a href="https://github.com/SudipMHX/arun-keyboard/releases"><strong>Download v0.1.0</strong></a>
  </p>
</div>

---

## Live Preview

**Production URL:** [https://arunkeyboard.vercel.app/](https://arunkeyboard.vercel.app/)

---

## Overview

This repository (`arun-web`) powers the official web experience for **Arun (অরুণ)**—featuring interactive product previews, a live Bengali/English phonetic & Bijoy 2000 playground, voice typing showcase, searchable documentation, FAQ, release checksums, and legal resources.

### Highlights

- **21 Dedicated App Router Pages** covering product showcase, documentation, resources, community, support, and legal pages.
- **Interactive Desktop & Typing Demos:**
  - Switchable Windows 11 GPUI mockup (`Settings Studio`, `Floating Top Bar & Avro Mouse`, and `13-Theme Appearance Studio`).
  - Live phonetic Bengali, English pass-through, and Unicode ↔ Bijoy 2000 preview playground.
  - Native Voice Pill showcase (`Local Whisper`, `Sherpa-ONNX`, `Cloud Whisper BYOK`) with spoken Bangla punctuation reference.
- **Liquid Glass Design System:** Built with subtle transparency, layered surfaces, cursor-tracking spotlight cards, and seamless **Dark / Light / System** theme switching.
- **Bengali + English Typography:** Uses `Plus Jakarta Sans`, `Inter`, `JetBrains Mono`, `Hind Siliguri`, and `Noto Sans Bengali` via `next/font/google`.
- **Global `Ctrl+K` Search & Breadcrumbs:** Instant client-side search across documentation pages, FAQ entries, and keyboard shortcuts.
- **SEO & Metadata:** Per-route metadata, Open Graph tags, `sitemap.xml`, `robots.txt`, `manifest.webmanifest`, and app icons.

---

## Tech Stack

| Category | Technology |
| --- | --- |
| Framework | [Next.js 16.5.3](https://nextjs.org/) (App Router, Turbopack) |
| Language | [TypeScript 5](https://www.typescriptlang.org/) |
| UI & Styling | [React 19.3.1](https://react.dev/) & [Tailwind CSS 4](https://tailwindcss.com/) |
| Animations | [Motion](https://motion.dev/) (`reducedMotion="user"`) |
| Icons | [Lucide React](https://lucide.dev/) |
| Theme Engine | [next-themes](https://github.com/pacocoursey/next-themes) |

---

## Site Map (21 Pages)

### Main Pages
| Route | Description |
| --- | --- |
| [`/`](https://arunkeyboard.vercel.app/) | Homepage with Hero, interactive GPUI desktop mockup, feature bento, live phonetic & Bijoy playground, voice showcase, benchmarks, and release CTA |
| [`/features`](https://arunkeyboard.vercel.app/features) | Complete feature deep-dive and **Implemented in v0.1.0 vs. Planned** comparison |
| [`/download`](https://arunkeyboard.vercel.app/download) | Windows 10/11 (`x64`) NSIS Installer & Portable ZIP details, verified SHA-256 checksums, system requirements, and Cargo build guide |
| [`/screenshots`](https://arunkeyboard.vercel.app/screenshots) | Interactive gallery for Settings Studio, Candidate Popup, Floating Top Bar, On-Screen Keyboard, Voice Pill, Tools & 13 Themes |
| [`/about`](https://arunkeyboard.vercel.app/about) | Vision, mission, Rust/GPUI architecture story, creator details, and open-source attributions |

### Product & Resources
| Route | Description |
| --- | --- |
| [`/documentation`](https://arunkeyboard.vercel.app/documentation) | Searchable documentation hub |
| [`/documentation/installation`](https://arunkeyboard.vercel.app/documentation/installation) | NSIS per-user setup, Portable ZIP (`arun.portable`), CLI flags, SmartScreen & uninstall guide |
| [`/documentation/getting-started`](https://arunkeyboard.vercel.app/documentation/getting-started) | First-time setup and quick-start typing guide |
| [`/documentation/typing`](https://arunkeyboard.vercel.app/documentation/typing) | Avro-compatible phonetic rules, 5 fixed layouts, `.avrolayout` XML import, Unicode ↔ Bijoy 2000 & Spell Checker |
| [`/documentation/voice-typing`](https://arunkeyboard.vercel.app/documentation/voice-typing) | Local Whisper, Sherpa-ONNX, BYOK Cloud Whisper, VAD & spoken Bangla punctuation |
| [`/documentation/keyboard-shortcuts`](https://arunkeyboard.vercel.app/documentation/keyboard-shortcuts) | Global hotkeys (`F12`, `Shift+F12`, `Ctrl+Shift+V`, `Ctrl+Shift+K`), candidate & prediction navigation, and OSK controls |
| [`/changelog`](https://arunkeyboard.vercel.app/changelog) | `v0.1.0` GPUI Native Edition release notes and engineering phase history |
| [`/roadmap`](https://arunkeyboard.vercel.app/roadmap) | Shipped `v0.1.0` milestones vs. planned future work |
| [`/faq`](https://arunkeyboard.vercel.app/faq) | Searchable & category-filtered FAQ accordion |

### Community & Support
| Route | Description |
| --- | --- |
| [`/support`](https://arunkeyboard.vercel.app/support) | Troubleshooting Windows UIPI, caret tracking fallback, offline STT models, Bijoy encoding & corrupt-file quarantine |
| [`/contact`](https://arunkeyboard.vercel.app/contact) | Developer contact details and client-side diagnostic report composer |
| [`/community`](https://arunkeyboard.vercel.app/community) | GitHub repository, discussions, issues, and community participation |
| [`/contribute`](https://arunkeyboard.vercel.app/contribute) | Rust 7-crate workspace overview, verification suite (`fmt`, `clippy`, `test`), and engineering rules |

### Legal
| Route | Description |
| --- | --- |
| [`/privacy`](https://arunkeyboard.vercel.app/privacy) | Local privacy policy (zero telemetry, zero keystroke logging, password-field suppression) |
| [`/terms`](https://arunkeyboard.vercel.app/terms) | Open-source terms of use |
| [`/license`](https://arunkeyboard.vercel.app/license) | Mozilla Public License 2.0 (`MPL-2.0`) & third-party attributions |

---

## Getting Started Locally

### Prerequisites

- **Node.js** 20+ (tested on Node `v26.6.0` / `npm 11.18.0`)

### Installation & Development

```bash
# Clone or enter the website directory
cd arun-web

# Install dependencies
npm install

# Start the local development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Scripts

```bash
npm run dev     # Start Next.js dev server
npm run lint    # Run ESLint checks
npm run build   # Build production bundle
npm run start   # Serve the production build
```

---

## Project Structure

```text
arun-web/
├── public/
│   └── images/
│       └── arun-logo.png          # Official Arun emblem
├── src/
│   ├── app/                       # Next.js App Router pages, SEO routes & icons
│   │   ├── documentation/         # 6 documentation routes
│   │   ├── features/
│   │   ├── download/
│   │   ├── screenshots/
│   │   ├── about/
│   │   ├── changelog/
│   │   ├── roadmap/
│   │   ├── faq/
│   │   ├── support/
│   │   ├── contact/
│   │   ├── community/
│   │   ├── contribute/
│   │   ├── privacy/
│   │   ├── terms/
│   │   ├── license/
│   │   ├── globals.css            # Liquid Glass design tokens & Tailwind v4 theme
│   │   ├── layout.tsx             # Fonts, ThemeProvider, Navbar & Footer
│   │   ├── manifest.ts            # Web app manifest
│   │   ├── robots.ts              # robots.txt generator
│   │   └── sitemap.ts             # sitemap.xml generator
│   ├── components/
│   │   ├── home/                  # Homepage sections & interactive playgrounds
│   │   ├── ui/                    # GlassCard, BadgePill, Breadcrumbs, icons
│   │   ├── navbar.tsx             # Responsive header & dropdown navigation
│   │   ├── footer.tsx             # Multi-column footer
│   │   ├── search-command.tsx     # Global Ctrl+K search dialog
│   │   ├── docs-shell.tsx         # Shared documentation sidebar & pagination
│   │   ├── docs-search.tsx        # Documentation topic filter
│   │   ├── faq-accordion.tsx      # Searchable FAQ accordion
│   │   ├── screenshots-gallery.tsx# Interactive surface gallery
│   │   └── contact-form.tsx       # Diagnostic report formatter
│   ├── data/
│   │   └── site.ts                # Centralized site metadata, releases, docs & FAQs
│   └── lib/
│       └── utils.ts               # Classname merge helper (cn)
├── next.config.ts
├── package.json
└── tsconfig.json
```

---

## Author & Credits

- **Creator & Maintainer:** [Mahatab Hossen Sudip](https://github.com/SudipMHX) (`sudipmhx@gmail.com`)
- **Desktop Application Repo:** [github.com/SudipMHX/arun-keyboard](https://github.com/SudipMHX/arun-keyboard)
- **AI Engineering Partner:** Gemini Hydrogen
- **License:** [Mozilla Public License 2.0 (MPL-2.0)](https://arunkeyboard.vercel.app/license)
