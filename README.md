# Tulsi — Engineering Portfolio

> **B.Tech CSE (Cloud Computing) @ SRMIST Chennai** · Agentic AI, MCP Security & Full-Stack Systems · **1st of 806** @ NitroStack × MCP Buildathon

**Production Site:** [tulsi-portfolio-three.vercel.app](https://tulsi-portfolio-three.vercel.app/) &nbsp;|&nbsp; **Stack:** React 18 · TypeScript 5.6 · Vite 5.4 · Tailwind CSS 3.4 · Framer Motion 12 · Custom WebGL & Canvas 2D

An interactive developer showcase where every section operates as a custom kinetic interface rather than static resume cards—spanning a damped-wave WebGL portrait rig, scroll-driven Voice-AI waveform synthesis, a depth-warped project deck with live control surfaces, a queryable 28-node skill topology, and an adaptive companion cursor.

---

## Navigation

- [Design Thesis](#design-thesis)
- [Interactive Subsystems](#interactive-subsystems)
- [Selected Builds](#selected-builds)
- [Runtime Architecture & File Map](#runtime-architecture--file-map)
- [Engineering Guardrails](#engineering-guardrails)
- [Setup & Deployment](#setup--deployment)

---

## Design Thesis

Most developer portfolios separate *visual showcase* from *engineering credibility*. This repository bridges both by encoding real systems ideas directly into the page mechanics:

1. **Deterministic Motion:** Physics-driven surfaces run on clamped timesteps (`1/240s` WebGL cloth solver) and GPU-composited transforms so interactions feel crisp across `60Hz`–`144Hz` panels.
2. **Tactile Telemetry:** Visitors can actively manipulate security cut toggles, noise sliders, skill dependency traces, voice synthesis visualizers, and horizontally scrubbed 3D cards inside the page.
3. **Tokenized Dual Chromatics:** Both Dark (`#0A0A0A`) and Warm Light (`#F6F3EC`) palettes share a single space-separated `--rgb-*` variable schema—driving DOM surfaces, SVG constellations, and animated ambient canvases together with zero hardcoded hex literals in UI components.

---

## Interactive Subsystems

### 1. Soft-Mesh WebGL Portrait Rig (`HeroSection` · `src/lib/livingPortrait.ts`)
- **Fixed-Step Membrane Solver:** Displaces a subdivided `72×72` vertex mesh via a damped wave equation integrated at `H = 1/240s` so pointer rubs and cheek pulls ripple organically without high-refresh-rate instability.
- **Monotonic Untangle Guard:** Runs a per-frame row/column ordering pass (`GAP` enforcement) before GPU upload so extreme drags deform elasticity smoothly without triangle self-intersection.
- **State-Machine Expressions:** Swaps cleanly across `59` pixel-aligned portrait frames for `16`-direction gaze tracking, hover winks/kisses, nose sneeze sequences, multi-pull frustration escalation, persistent hair-color cycling, and autonomous `30–45s` idle acts.

### 2. Acoustic Bio Synthesizer & Artifact Perimeter (`AboutSection` · `AboutVoiceTransition` · `AboutProjectArtifacts`)
- **Scroll-Triggered Waveform Synthesis:** Entering `#about` automatically runs a `3.8s` Canvas 2D synthesis animation in either **Dot-Grid** or **ASCII** harmonic mode before settling the full biography—complete with instant reset above the fold and manual replay/mode toggles.
- **Constellation Field & Corner Sculptures:** A cursor-parallax dot matrix (`AboutBackground.tsx`) links four interactive project artifacts: Aegis's sequential node lattice, Recallify's fanned 5-disk `3.5"` HD floppy cartridge deck, EcoScan's route-animated globe, and QBitX's orbital phase rings.

### 3. Depth-Warped Showcase Deck & Skill Dependency Mesh (`ProjectsSection` · `ProjectPoster` · `ServicesSection`)
- **Three-Zone Project Stage:** Supports vertical drag gestures, wheel-pill scrubbing, keyboard arrow traversal, and a slide-over `Index` drawer across 6 full-stack and AI systems builds.
- **Live Embedded Controls:** Frame 1 renders live interactive posters—including Aegis's capability-cut policy toggle and QBitX's signal noise slider—alongside multi-frame screenshot galleries and full case-study modals.
- **Queryable 28-Node Skill Topology (`TRACE`):** Selecting any technical skill illuminates its upstream and downstream connections inside an interactive SVG graph while cross-linking directly to the repositories where it shipped.

### 4. Scroll-Coupled CD-Unfurl Wins & Spotlight Experience (`CertificationsSection` · `ExperienceSection`)
- **Jewel-Case Cascade to Snap Carousel:** Vertical scroll progress maps (`useScroll` + `useSpring`) gather the 5 hackathon/achievement cards into an angled 3D stack, fan them outward across a skewed wave with gleaming spine rims, and lock them into a horizontally scrollable `snap-x` stage backed by a Canvas 2D rotating octahedron prism and an `806`-team dot-grid graphic.
- **Spotlight Comparison Stack:** Experience rows animate from `90%` resting width to `100%` spotlight focus on hover/focus and expand inline to inspect project outcomes across SRMIST teams.

### 5. Companion Cursor & Gated Ambient Backdrops (`MascotCursor` · `SectionBackdrop`)
- **Expressive Pointer & Touch Companion:** Desktop runs a zero-re-render `requestAnimationFrame` follower paired with velocity tilt, `360°` spin flips (double-click / 4-click combo), idle curious peeks, click ripple bursts, live-typed speech bubbles across 12 cooldown-gated page zones, and direct reactions to `portrait-interact` events; narrow/touch viewports adapt into a scroll-aware bottom-right companion bar.
- **Section-Specific Motion Layers:** Nine custom ambient layers (`SectionBackdrop.tsx`)—orbital reticles, filmstrip sweeps, sonar rings, blueprint grids, constellation paths, vertical telemetry conduits, starburst arrays, workflow wave tracks, and contact signal beacons—automatically pause via `IntersectionObserver` when scrolled off-screen.

---

## Selected Builds

| # | Project | Domain & Implementation Focus | Core Stack | Links |
| :-: | :--- | :--- | :--- | :--- |
| `01` | **Aegis** | MCP server & capability-graph security auditor identifying toxic multi-tool permission chains | Python · MCP · NetworkX · Graph Policy | [Source](https://github.com/itsTulsi/aegis-mcp) |
| `02` | **Recallify** | Offline-first AI visual workspace for indexing code tracebacks, math formulas & diagrams by meaning | Next.js · Chrome MV3 · Electron · IndexedDB | [Source](https://github.com/itsTulsi/Recallify) · [Live](https://recallify-virid.vercel.app) |
| `03` | **SRM Redesign** | Campus onboarding path builder paired with a third-person playable 3D campus explorer & minimap | TypeScript · React · 3D Campus · Quests | [Source](https://github.com/itsTulsi/SRM-Redesign) · [Live](https://srm-redesign-one.vercel.app/) |
| `04` | **Setl-it** | Shared expense splitter supporting exact/percentage splits, settlement fairness simulator & real-time SSE updates | React 18 · TanStack Query · Java 21 · Spring Boot · PostgreSQL 17 | [Source](https://github.com/itsTulsi/Setl-it) · [Live](https://setl-it.vercel.app) |
| `05` | **EcoScan** | Civic waste mapping platform combining vision classification, OCR checks & geospatial hotspot tracking | FastAPI · OpenCV · PaddleOCR · Next.js | [Source](https://github.com/itsTulsi/EcoScan) · [Live](https://eco-scan-eight.vercel.app/) |
| `06` | **QBitX** | Interactive quantum decoherence visualizer benchmarking physical RLC circuits against neural/LSTM models | PyTorch · FastAPI · Signal Sim · ESP32 HIL | [Source](https://github.com/itsTulsi/QNoise_QBitX) · [Live](https://q-noise-q-bit-x.vercel.app) |

---

## Runtime Architecture & File Map

```mermaid
flowchart LR
    A["index.html + main.tsx"] --> B["App.tsx (Theme & Command State)"]
    B --> C["WebGL Rig: livingPortrait.ts"]
    B --> D["10 Section Bands + SectionBackdrop.tsx (IO-Gated)"]
    B --> E["MascotCursor.tsx (Desktop rAF / Mobile Bar)"]
    B --> F["CommandPalette.tsx (Ctrl+K) & ContactModal.tsx"]
    D --> G["Voice AI Canvas + Skill SVG Graph + Wins CD Carousel"]
    F --> H["Web3Forms JSON Dispatch"]
```

<details>
<summary><strong>Inspect Full Repository Inventory</strong></summary>

| Layer | Modules & Responsibilities |
| :--- | :--- |
| **Entry & Token System** | [index.html](index.html) (meta, OG cards, `Anek Latin` variable font) · [src/main.tsx](src/main.tsx) · [src/App.tsx](src/App.tsx) · [src/index.css](src/index.css) (RGB theme tokens, keyframe motion library) |
| **Graphics & A11y Core** | [src/lib/livingPortrait.ts](src/lib/livingPortrait.ts) (WebGL shaders, wave solver, untangler) · [src/lib/useDialogA11y.ts](src/lib/useDialogA11y.ts) (focus trap, `Escape`, scroll lock) |
| **Page Bands (`src/components/`)** | `HeroSection.tsx` · `MarqueeSection.tsx` · `AboutSection.tsx` · `FocusTracksSection.tsx` · `ProjectsSection.tsx` · `ServicesSection.tsx` · `ExperienceSection.tsx` · `CertificationsSection.tsx` · `ProcessSection.tsx` · `SayHelloSection.tsx` |
| **Visual & Motion Systems** | `AboutBackground.tsx` · `AboutVoiceTransition.tsx` · `AboutProjectArtifacts.tsx` · `ProjectPoster.tsx` · `SectionBackdrop.tsx` · `MascotCursor.tsx` |
| **Interactive Overlays & Primitives** | `CommandPalette.tsx` · `ContactModal.tsx` · `FadeIn.tsx` · `Magnet.tsx` · `AnimatedText.tsx` · `ContactButton.tsx` · `LiveProjectButton.tsx` |
| **Static Assets (`public/` & `src/assets/`)** | `public/Tulsi_Resume.pdf` · `public/portrait/` · `public/og-image.png` · `src/assets/cursor/` · `src/assets/marquee/` · `src/assets/projects/` |

</details>

---

## Engineering Guardrails

| Principle | Implementation Detail |
| :--- | :--- |
| **Strict Color Tokenization** | Components bind exclusively to semantic CSS variables (`rgb(var(--rgb-*) / alpha)`), ensuring both Dark and Light themes recolor SVGs, backdrops, borders, and canvases uniformly. |
| **Viewport Render Gating** | Both the WebGL portrait engine and `[data-section-backdrop]` instances attach `IntersectionObserver` listeners so off-screen loops and keyframes pause automatically. |
| **Accessible Motion & Inputs** | `prefers-reduced-motion` freezes backdrop keyframes, bypasses scroll-unfurl animations, hides the custom cursor, and keeps keyboard navigation intact (`Ctrl+K` launcher, `aria-live` copy/form feedback, trapped modal focus). |
| **Serverless Contact Pipeline** | Deployable on any static CDN with zero backend infrastructure; async form payloads submit natively to Web3Forms from [ContactModal.tsx](src/components/ContactModal.tsx). |

---

## Setup & Deployment

```bash
git clone https://github.com/itsTulsi/Portfolio.git
cd Portfolio
npm install
npm run dev       # Local Vite dev server at http://localhost:5173
npm run build     # Type-check (tsc -b) + production bundle -> dist/
npm run preview   # Serve dist/ locally for final checks
```

### Environment Configuration (Optional)

Web3Forms submission works out of the box and supports overriding credentials via `.env`:

```env
VITE_WEB3FORMS_KEY=your_web3forms_access_key
VITE_FORM_ENDPOINT=https://your-custom-form-endpoint
```

---

**Connect:** [singhtulsi1919@gmail.com](mailto:singhtulsi1919@gmail.com) · [GitHub (`itsTulsi`)](https://github.com/itsTulsi) · [LinkedIn](https://linkedin.com/in/tulsi-19343b380) · [Resume PDF](public/Tulsi_Resume.pdf)
