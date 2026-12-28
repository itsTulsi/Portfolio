<div align="center">

# Tulsi — Portfolio

**An interactive, WebGL-driven developer portfolio built with React, TypeScript, and custom Canvas & motion systems.**<br/>
Agentic AI · MCP security · WebGL soft-mesh physics · dual-theme tokens · zero custom backend.

### [View it live →](https://tulsi-portfolio-three.vercel.app/)

[![React](https://img.shields.io/badge/React-18.3-141414?style=flat-square&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-141414?style=flat-square&logo=typescript&logoColor=3178C6)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5.4-141414?style=flat-square&logo=vite&logoColor=646CFF)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-141414?style=flat-square&logo=tailwindcss&logoColor=06B6D4)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12.38-141414?style=flat-square&logo=framer&logoColor=ffffff)](https://www.framer.com/motion/)
[![WebGL](https://img.shields.io/badge/Graphics-WebGL_%2B_Canvas_2D-E4572E?style=flat-square)](#architecture)
[![Vercel](https://img.shields.io/badge/Deployed-Vercel-141414?style=flat-square&logo=vercel&logoColor=ffffff)](https://tulsi-portfolio-three.vercel.app/)

[Overview](#overview) · [Highlights](#highlights) · [Projects Shipped](#projects-shipped) · [Tech Stack](#tech-stack) · [Architecture](#architecture) · [Running Locally](#running-locally)

</div>

---

## Overview

This is the personal portfolio of **Tulsi** — a second-year B.Tech Computer Science (Cloud Computing) student at **SRMIST, Chennai** focused on **Agentic AI**, **MCP capability-graph security**, and **full-stack product engineering** (*1st of 806 at the NitroStack × MCP Buildathon*).

Rather than treating the portfolio as a static resume wrapper, every major section is built as a self-contained interactive instrument: a custom WebGL soft-mesh face rig on load, a scroll-triggered Voice AI dot-matrix/ASCII synthesizer in About, a 3D perspective project stack with live policy & signal controls, a queryable SVG skill graph, and a scroll-driven CD-unfurl wins stage. It ships as a static Vite bundle on Vercel, with contact submissions routed directly through the Web3Forms JSON API.

---

## Highlights

- **WebGL Living Portrait Engine (`src/lib/livingPortrait.ts`):** Hand-written vertex and fragment shaders over a subdivided `72×72` soft mesh simulated with a damped wave equation at a fixed `1/240s` physics step. Cycles across `59` pixel-aligned portrait frames for 16-direction cursor gaze, hover winks/kisses, nose sneezes, cheek pulls (tracked for frustration mood escalation), and `30–45s` autonomous idle behaviors — guarded by an untangle pass so overlapping nodes never fold into dark cuts.
- **Interactive Mascot Cursor & Mobile Companion (`MascotCursor.tsx`):** A dual desktop reticle and `requestAnimationFrame`-lerped sprite (`idle`, `hover`, `click`) with velocity tilt, celebratory `360°` flips on double-click or 4-click streaks, idle curious peeks after `6.5s`, target click ripples, and live-typed speech bubbles across 12 cooldown-gated page pools + `portrait-interact` events. On touch/narrow screens, it switches automatically to a persistent bottom-right scroll & tap companion bar (`localStorage`-persisted visibility toggle).
- **Voice AI About Synthesis & Orbital Constellation (`AboutSection.tsx`, `AboutVoiceTransition.tsx`, `AboutBackground.tsx`):** Scrolling into `#about` triggers an automatic `3.8s` Canvas 2D waveform synthesis (`Dot grid` and `ASCII` acoustic mounds) that resolves the biography in place, flanked by a cursor-parallax SVG orbital backdrop and four interactive project artifacts — including a cycled 5-disk `3.5"` floppy cartridge stack for Recallify, glowing security topology for Aegis, route-animated globe for EcoScan, and rotating quantum rings for QBitX.
- **Teams & Ecosystem Converging Marquee (`FocusTracksSection.tsx` & `MarqueeSection.tsx`):** Dual scroll-reactive project highlight rows paired with a continuous left-and-right converging ecosystem marquee anchored around a central geometric mark.
- **3D Warped Project Stack & Interactive Frame Posters (`ProjectsSection.tsx` & `ProjectPoster.tsx`):** Three-zone project stage where cards tilt in pointer space and cycle vertically by drag, wheel pill hover, buttons, or arrow keys, alongside an expandable `Index` matrix and full case-study modal. Frame 1 features interactive custom UIs directly inside the showcase (including Aegis's toxic-chain policy cut toggle and QBitX's live noise-level slider).
- **Queryable Skill Architecture Graph (`ServicesSection.tsx`):** Categorized capabilities (`01`–`06`) wired into an interactive SVG dependency graph (`TRACE`) where selecting or hovering any skill highlights real cross-project dependencies across shipped repositories.
- **Spotlight Experience Rows (`ExperienceSection.tsx`):** Stacked comparison rows (`90%` resting -> `100%` focused spotlight) that expand smoothly on click to expose role scope, dates, and deliverables across SRMIST engineering and leadership teams.
- **CD-Unfurl & Horizontally Scrollable Wins Deck (`CertificationsSection.tsx`):** Scroll-linked choreography (`useScroll` + `useSpring`) that gathers the 5 win cards into a fanned 3D pile, swings them open like an acrylic jewel-case collection with gleaming spine rims, and settles into the 3-card 3D deck with full horizontal wheel/drag/touch scrolling, `Replay spread`, Canvas 2D rotating octahedron prism, and an `806`-team buildathon dot-grid canvas.
- **Section-Matched Ambient Backdrops (`SectionBackdrop.tsx` & `src/index.css`):** Custom CSS-token backdrops tailored to every section — studio orbital reticle in Hero, filmstrip sweeps in Marquee, sonar pulses in Ecosystem, blueprint grids in Projects, drifting constellation paths in Skills, vertical telemetry conduits in Experience, celebratory starburst rays in Wins, dashed pipeline curves in Process, and an acoustic signal beacon in Contact.
- **Command Palette (`Ctrl+K` / `⌘K`) & Dual Theme Tokens (`CommandPalette.tsx`):** Instant keyboard navigation across sections, project demos, theme modes (`Dark` / warm `Light`), email copy, portrait triggers, and resume preview.

---

## Projects Shipped

| # | Project | Focus & Architecture | Key Stack | Links |
| :--- | :--- | :--- | :--- | :--- |
| **01** | **Aegis** | MCP AI agent security & capability-graph policy analyzer detecting toxic tool chains | Python · MCP · NetworkX · Graph Policy | [Code](https://github.com/itsTulsi/aegis-mcp) |
| **02** | **Recallify** | Offline-first AI visual knowledge workspace & semantic traceback/formula search | Next.js · Chrome MV3 · Electron · IndexedDB | [Code](https://github.com/itsTulsi/Recallify) · [Live](https://recallify-virid.vercel.app) |
| **03** | **SRM Redesign** | Editorial campus onboarding path builder & third-person playable 3D campus tour | TypeScript · React · 3D Explorer · Quests | [Code](https://github.com/itsTulsi/SRM-Redesign) · [Live](https://srm-redesign-one.vercel.app/) |
| **04** | **Setl-it** | Shared expense manager with group split modes, fairness simulator, budgets & SSE updates | React 18 · TanStack Query · Java 21 · Spring Boot · PostgreSQL | [Code](https://github.com/itsTulsi/Setl-it) · [Live](https://setl-it.vercel.app) |
| **05** | **EcoScan** | Civic waste reporting platform with EXIF/vision verification & geospatial cluster maps | FastAPI · OpenCV · PaddleOCR · Next.js | [Code](https://github.com/itsTulsi/EcoScan) · [Live](https://eco-scan-eight.vercel.app/) |
| **06** | **QBitX** | Quantum noise oscilloscope comparing physical RLC response vs. neural/LSTM modeling | PyTorch · FastAPI · Signal Sim · ESP32 HIL | [Code](https://github.com/itsTulsi/QNoise_QBitX) · [Live](https://q-noise-q-bit-x.vercel.app) |

---

## Tech Stack

| Layer | Choice |
| :--- | :--- |
| **UI & Type System** | [React 18](https://react.dev/) with [TypeScript 5.6](https://www.typescriptlang.org/) |
| **Build Tooling** | [Vite 5](https://vite.dev/) (`tsc -b && vite build`) |
| **3D / Custom Graphics** | Hand-written WebGL mesh shader + Canvas 2D + SVG |
| **Motion & Microinteractions** | [Framer Motion 12](https://www.framer.com/motion/) + GPU-composited CSS keyframes |
| **Styling & Tokens** | [Tailwind CSS 3](https://tailwindcss.com/) over space-separated RGB custom properties (`--rgb-*`) |
| **Icons & Typography** | [Lucide React](https://lucide.dev/) · [Anek Latin](https://fonts.google.com/specimen/Anek+Latin) variable font |
| **Contact Delivery** | [Web3Forms](https://web3forms.com/) direct `POST` JSON API (no self-hosted server) |
| **Hosting** | [Vercel](https://vercel.com/) static production deployment |

---

## Architecture

```text
├── index.html                               # Metadata, Open Graph tags, Google Fonts (Anek Latin)
├── public/
│   ├── favicon.svg                          # Vector site mark
│   ├── og-image.png                         # Social share card (1200x630)
│   ├── Tulsi_Resume.pdf                     # Linked downloadable resume
│   └── portrait/                            # Pixel-aligned Living Portrait frames
└── src/
    ├── main.tsx                             # React root entry
    ├── App.tsx                              # 10-band page composition, theme state & Ctrl+K wiring
    ├── index.css                            # Dark/Light RGB design tokens, typography, backdrop & mascot keyframes
    ├── assets/
    │   ├── cursor/                          # Mascot idle, hover, click sprite PNGs
    │   ├── marquee/                         # Feature highlight captures
    │   └── projects/                        # Case-study screenshots across 6 builds
    ├── lib/
    │   ├── livingPortrait.ts                # WebGL soft-mesh wave solver, untangler, gaze & expression engine
    │   └── useDialogA11y.ts                 # Focus trapping, Escape close & body scroll-lock hook
    └── components/
        ├── HeroSection.tsx                  # Nav bar, portrait mount, progressive hint loop & hero CTAs
        ├── MarqueeSection.tsx               # Scroll-coupled dual track showcase strip
        ├── AboutSection.tsx                 # Scroll-entry trigger + 4-corner interactive artifact frame
        ├── AboutBackground.tsx              # Cursor-parallax dot grid, orbital rings & travelling Bezier pulses
        ├── AboutVoiceTransition.tsx         # Canvas 2D Dot-grid & ASCII waveform voice synthesis engine
        ├── AboutProjectArtifacts.tsx        # Aegis nodes, Recallify 5-disk floppy stack, EcoScan globe, QBitX rings
        ├── FocusTracksSection.tsx           # Dual converging ecosystem marquee around TULSI mark
        ├── ProjectsSection.tsx              # 3D warped stack stage, drag/wheel nav, Index drawer & case-study modal
        ├── ProjectPoster.tsx                # Interactive Frame-1 canvases (Aegis cut toggle, QBitX noise slider)
        ├── ServicesSection.tsx              # Skill categories + 28-node interactive dependency tracer
        ├── ExperienceSection.tsx            # Vesyl-inspired stacked spotlight comparison rows
        ├── CertificationsSection.tsx        # CD-unfurl scroll transition, horizontal carousel & 3D prism canvas
        ├── ProcessSection.tsx               # 5-step workflow timeline & affiliation ticker
        ├── SayHelloSection.tsx              # Closing CTA, one-click clipboard copy, live region & footer
        ├── SectionBackdrop.tsx              # IntersectionObserver-gated animated SVG/CSS backdrops per section
        ├── MascotCursor.tsx                 # Desktop reticle/mascot engine + mobile scroll/tap companion
        ├── CommandPalette.tsx               # Ctrl+K / Cmd+K quick command & jump dialog
        ├── ContactModal.tsx                 # Web3Forms async form with validation & live status feedback
        ├── ContactButton.tsx                # Reusable gradient CTA button
        ├── LiveProjectButton.tsx            # Reusable project outline CTA button
        ├── AnimatedText.tsx                 # Scroll-scrubbed character opacity reveal helper
        ├── FadeIn.tsx                       # Motion reveal wrapper
        └── Magnet.tsx                       # Pointer-attracted wrapper for primary buttons
```

---

## Engineering Details

- **Zero hardcoded component hex colors:** All components consume semantic Tailwind tokens wired to CSS `--rgb-*` triplets in [src/index.css](src/index.css), so Dark (`#0A0A0A`) and Light (`#F6F3EC`) modes—including custom SVGs, radial backdrops, and canvases—stay aligned across every state.
- **Off-screen render gating:** Both the WebGL Living Portrait loop (`src/lib/livingPortrait.ts`) and every `[data-section-backdrop]` layer (`SectionBackdrop.tsx`) attach `IntersectionObserver` listeners to pause GPU work and CSS keyframe animations automatically outside the viewport.
- **Fixed-timestep soft-body solver:** The Living Portrait mesh integrates at `H = 1/240s` with clamped substeps and monotonic grid untangling, preventing spring overshoot or polygon inversion on `120Hz+` displays.
- **Progressive degradation & accessibility:** `prefers-reduced-motion` disables the mascot cursor overlay, pauses keyframe backdrops, skips scroll-unfurl choreography directly to settled positions, and swaps portrait physics cleanly; dialog overlays manage focus return and `Escape` dismissal via [src/lib/useDialogA11y.ts](src/lib/useDialogA11y.ts); touch viewports automatically replace custom pointer tracking with a compact mobile companion bar.

---

## Running Locally

```bash
git clone https://github.com/itsTulsi/Portfolio.git
cd Portfolio
npm install
npm run dev       # starts dev server -> http://localhost:5173
npm run build     # runs tsc -b && vite build -> dist/
npm run preview   # serves production bundle locally
```

### Optional Environment Variables

[ContactModal.tsx](src/components/ContactModal.tsx) works out of the box with Web3Forms and accepts overrides in `.env`:

```env
VITE_WEB3FORMS_KEY=your_web3forms_access_key
VITE_FORM_ENDPOINT=https://your-custom-form-endpoint
```

---

<div align="center">

**Tulsi** — AI Agents & Full-Stack Developer · SRMIST Chennai

[Live Portfolio](https://tulsi-portfolio-three.vercel.app/) · [GitHub](https://github.com/itsTulsi) · [LinkedIn](https://linkedin.com/in/tulsi-19343b380) · [Email](mailto:singhtulsi1919@gmail.com)

</div>
