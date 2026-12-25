# Tulsi — Portfolio

Personal portfolio website built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, WebGL, and Canvas 2D.

**Live:** [tulsi-portfolio-three.vercel.app](https://tulsi-portfolio-three.vercel.app/)

---

## Features

- **Interactive 3D Living Portrait (`HeroSection` & `src/lib/livingPortrait.ts`):** Custom WebGL soft-mesh shader with damped wave physics, 16-direction cursor gaze tracking, hover/tap/pull reactions, idle animations, progressive hint prompts, and keyboard trigger support (`Make the portrait react`).
- **Mascot Cursor (`MascotCursor.tsx`):** Theme-matched circle pointer paired with a floating character sprite (`idle`, `hover`, `click`), pointer-velocity lean, contextual one-time speech bubbles, and a persistent **Hide mascot / Show mascot** toggle (`localStorage`).
- **Command Palette (`Ctrl+K` / `⌘K`):** Keyboard-accessible quick launcher (`CommandPalette.tsx`) to jump across sections and projects, open live demos, switch themes, copy email, trigger portrait reactions, or open the resume PDF.
- **Light & Dark Theme (`src/index.css` & `tailwind.config.js`):** CSS custom-property design tokens switching seamlessly between Dark mode and warm Light mode with `localStorage` persistence.
- **About & Interactive Artifacts (`AboutSection.tsx` & `AboutProjectArtifacts.tsx`):** Scroll-revealed narrative surrounded by parallax-reactive artwork cards for Aegis, Recallify, EcoScan, and QBitX.
- **Projects Showcase (`ProjectsSection.tsx` & `ProjectPoster.tsx`):** Scroll-driven horizontal sticky cards featuring interactive Frame 1 posters (Aegis policy cut toggle, QBitX noise-level slider, plus custom SVG posters), live screenshots, stack cards, case-study modals, and direct GitHub / Live Demo links:
  1. **Aegis** — MCP-based AI agent security & capability-graph policy analyzer ([Code](https://github.com/itsTulsi/aegis-mcp))
  2. **Recallify** — Offline-first AI visual knowledge workspace ([Code](https://github.com/itsTulsi/Recallify) · [Live demo](https://recallify-virid.vercel.app))
  3. **SRM Redesign** — Campus onboarding path builder & 3D explorer ([Code](https://github.com/itsTulsi/SRM-Redesign) · [Live demo](https://srm-redesign-one.vercel.app/))
  4. **Setl-it** — Full-stack shared expense manager ([Code](https://github.com/itsTulsi/Setl-it) · [Live demo](https://setl-it.vercel.app))
  5. **EcoScan** — Civic waste mapping & vision verification platform ([Code](https://github.com/itsTulsi/EcoScan) · [Live demo](https://eco-scan-eight.vercel.app/))
  6. **QBitX** — Quantum signal noise simulation & LSTM vs. RLC comparison ([Code](https://github.com/itsTulsi/QNoise_QBitX) · [Live demo](https://q-noise-q-bit-x.vercel.app))
- **Technical Skills, Experience & Wins:** Clean categorized technical skills (`ServicesSection.tsx`), expandable campus & engineering timeline (`ExperienceSection.tsx`), interactive **Wins** 3D perspective card deck with a custom 3D Canvas octahedron prism & 806-dot hackathon graphic (`CertificationsSection.tsx`), and an email-enabled contact modal (`ContactModal.tsx`).

---

## Tech Stack

- **Framework:** React 18, TypeScript, Vite 5
- **Styling:** Tailwind CSS 3 (`rgb(var(--rgb-*) / <alpha-value>)` theme tokens)
- **Motion & Icons:** Framer Motion, Lucide React
- **Graphics:** Custom WebGL mesh deformation & HTML5 Canvas 2D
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
    │   ├── AboutProjectArtifacts.tsx
    │   ├── ProjectsSection.tsx
    │   ├── ProjectPoster.tsx
    │   ├── ServicesSection.tsx
    │   ├── ExperienceSection.tsx
    │   ├── CertificationsSection.tsx
    │   ├── ProcessSection.tsx
    │   ├── SayHelloSection.tsx
    │   ├── CommandPalette.tsx
    │   └── ContactModal.tsx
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
