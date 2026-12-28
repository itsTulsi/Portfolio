# Tulsi — Portfolio

Interactive developer portfolio built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, WebGL, and Canvas 2D — featuring a real-time soft-mesh 3D living portrait, an expressive mascot cursor/companion, a voice-AI scroll synthesis About experience, a 3D stacked project showcase, a live technical skill graph, and a scroll-triggered 3D CD-unfurl wins stage.

**Live:** [tulsi-portfolio-three.vercel.app](https://tulsi-portfolio-three.vercel.app/)

---

## Features

- **Interactive 3D Living Portrait (`HeroSection.tsx` & `src/lib/livingPortrait.ts`):** Custom WebGL soft-mesh shader with damped wave physics, 16-direction cursor gaze tracking, hover/tap/pull reactions, idle expressions, progressive hint prompts, and keyboard trigger support (`Make the portrait react`).
- **Interactive Mascot Cursor & Mobile Companion (`MascotCursor.tsx`):** Custom circle target reticle paired with a floating character sprite (`idle`, `hover`, `click`) featuring pointer-velocity lean, excited hover bounce, 360° spin flips on double-click / click streaks, curious idle peek animations, click ripple bursts, animated typed speech bubbles with rotating section-aware quips, mobile scroll/tap companion mode, and a persistent **Hide mascot / Show mascot** toggle (`localStorage`).
- **Voice-AI & Constellation About Section (`AboutSection.tsx`, `AboutBackground.tsx`, `AboutVoiceTransition.tsx`, `AboutProjectArtifacts.tsx`):**
  - Cursor-parallax orbital constellation backdrop connecting four interactive corner project artifacts, including a fanned cycling 5-disk 3.5" floppy cartridge stack for Recallify, glowing security mesh for Aegis, rotating globe telemetry for EcoScan, and pulsing orbital rings for QBitX.
  - Scroll-triggered Voice AI synthesis card (`Dot grid` & `ASCII` waveform canvases) that builds the About narrative live on entry with manual replay and visualizer mode toggles.
- **Teams & Ecosystem Converging Marquee (`FocusTracksSection.tsx` & `MarqueeSection.tsx`):** Dual continuous horizontal image marquee and a symmetric converging partner/stack strip anchored around a geometric center mark.
- **3D Stacked Projects Stage (`ProjectsSection.tsx` & `ProjectPoster.tsx`):** Interactive vertical 3-zone showcase with pointer-tilted warped center preview cards, vertical drag/wheel/keyboard project switching, an expandable `Index` overview, theme-adaptive color stages, inline shot cyclers, full case-study modals, and direct GitHub / Live Demo links:
  1. **Aegis** — MCP-based AI agent security & capability-graph policy analyzer ([Code](https://github.com/itsTulsi/aegis-mcp))
  2. **Recallify** — Offline-first AI visual knowledge workspace ([Code](https://github.com/itsTulsi/Recallify) · [Live demo](https://recallify-virid.vercel.app))
  3. **SRM Redesign** — Campus onboarding path builder & 3D explorer ([Code](https://github.com/itsTulsi/SRM-Redesign) · [Live demo](https://srm-redesign-one.vercel.app/))
  4. **Setl-it** — Full-stack shared expense manager ([Code](https://github.com/itsTulsi/Setl-it) · [Live demo](https://setl-it.vercel.app))
  5. **EcoScan** — Civic waste mapping & vision verification platform ([Code](https://github.com/itsTulsi/EcoScan) · [Live demo](https://eco-scan-eight.vercel.app/))
  6. **QBitX** — Quantum signal noise simulation & LSTM vs. RLC comparison ([Code](https://github.com/itsTulsi/QNoise_QBitX) · [Live demo](https://q-noise-q-bit-x.vercel.app))
- **Interactive Technical Skill Architecture Graph (`ServicesSection.tsx`):** Categorized skills (`01`–`06`) paired with a live interactive SVG dependency graph linking languages, frameworks, AI/MCP tooling, and shipped projects (`TRACE`).
- **Stacked Comparison Experience Timeline (`ExperienceSection.tsx`):** Hover-to-spotlight (`90% -> 100%`) and click-to-expand experience rows detailing work across SRMIST engineering teams and campus leadership roles, plus a direct resume CTA.
- **CD-Unfurl & Horizontally Scrollable 3D Wins Deck (`CertificationsSection.tsx`):** Scroll-triggered 3D CD-collection stack-to-wave entrance choreography settling into a 3D perspective carousel with horizontal scroll/drag/keyboard navigation, `Replay spread` control, Canvas 2D rotating achievement prism, `806`-team dot matrix visualization, and modal certificate summaries.
- **Section-Matched Ambient Backdrops (`SectionBackdrop.tsx` & `src/index.css`):** Custom CSS-token-driven animated backgrounds tailored per section (Hero orbital reticle, Marquee sweeps, Focus sonar pulses, Projects blueprint grid, Skills mesh, Experience telemetry conduits, Wins starburst arena, Process wave paths, and Say Hello signal beacon) with automatic off-screen `IntersectionObserver` pausing and `prefers-reduced-motion` compliance.
- **Command Palette (`CommandPalette.tsx`) & Theme System (`Dark` / `Light`):** `Ctrl+K` / `⌘K` quick launcher for section navigation, project demos, theme switching (`localStorage`), email copy, and resume preview.
- **Direct Contact Flow (`SayHelloSection.tsx` & `ContactModal.tsx`):** Closing CTA section with one-click email copy, resume download, social links, and Web3Forms-backed contact dialog.

---

## Tech Stack

- **Framework:** React 18, TypeScript, Vite 5
- **Styling:** Tailwind CSS 3 (`rgb(var(--rgb-*) / <alpha-value>)` theme tokens for Dark & Light modes)
- **Motion & Icons:** Framer Motion, Lucide React
- **Graphics:** Custom WebGL mesh deformation & HTML5 Canvas 2D / SVG
- **Contact Delivery:** Web3Forms (`POST` JSON API)

---

## Project Structure

```text
├── index.html
├── public/
│   ├── favicon.svg
│   ├── og-image.png
│   ├── Tulsi_Resume.pdf
│   └── portrait/            # Preloaded and lazy WebP portrait states
└── src/
    ├── App.tsx
    ├── index.css
    ├── main.tsx
    ├── assets/
    │   ├── cursor/          # Mascot idle, hover, and click sprites
    │   ├── marquee/         # Showcase marquee frames
    │   └── projects/        # Project screenshots
    ├── components/
    │   ├── HeroSection.tsx
    │   ├── MarqueeSection.tsx
    │   ├── AboutSection.tsx
    │   ├── AboutBackground.tsx
    │   ├── AboutVoiceTransition.tsx
    │   ├── AboutProjectArtifacts.tsx
    │   ├── FocusTracksSection.tsx
    │   ├── ProjectsSection.tsx
    │   ├── ProjectPoster.tsx
    │   ├── ServicesSection.tsx
    │   ├── ExperienceSection.tsx
    │   ├── CertificationsSection.tsx
    │   ├── ProcessSection.tsx
    │   ├── SayHelloSection.tsx
    │   ├── SectionBackdrop.tsx
    │   ├── MascotCursor.tsx
    │   ├── CommandPalette.tsx
    │   ├── ContactModal.tsx
    │   └── ...              # Reusable UI helpers (FadeIn, Magnet, buttons)
    └── lib/
        ├── livingPortrait.ts
        └── useDialogA11y.ts
```

---

## Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Type-check and build for production
npm run build

# Preview production build locally
npm run preview
```

### Optional Environment Variables

`ContactModal.tsx` submits directly via Web3Forms out of the box and optionally supports overriding the form key or endpoint in `.env`:

```env
VITE_WEB3FORMS_KEY=your_web3forms_access_key
VITE_FORM_ENDPOINT=https://your-custom-form-endpoint
```

---

## Contact

- **Email:** singhtulsi1919@gmail.com
- **GitHub:** [github.com/itsTulsi](https://github.com/itsTulsi)
- **LinkedIn:** [linkedin.com/in/tulsi-19343b380](https://linkedin.com/in/tulsi-19343b380)
