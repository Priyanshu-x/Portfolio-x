# Priyanshu Kushwaha — Portfolio

Personal engineering portfolio for **Priyanshu Kushwaha** — Full-Stack Developer, Cloud Infrastructure Builder, and Cybersecurity Student.

Built with React, TypeScript, Vite, Tailwind CSS, and Three.js under a **Radical Dark Editorial** design system, featuring an interactive 3D hanging technology bulbs installation, engineering case studies, a `Ctrl/Cmd + K` command palette, and an optional interactive terminal mode.

Live URL: <https://priyanshu-x.vercel.app>

---

## Features

- **3D Hanging Technology Bulbs Hero:** Interactive Three.js WebGL glass-bulb sculpture with controlled lighting, subtle pointer parallax, click/tap stack inspection, `IntersectionObserver` off-screen pause, `prefers-reduced-motion` support, and SVG fallback.
- **Featured Engineering Case Studies:** Alternating editorial spreads showcasing **BlackBox** (architecture diagram), **WhatsApp Forensic Analyzer** (verified GitHub release record), **Kaizen**, **File-Board**, **Chattr**, and **FocusLock**.
- **Complete Information Architecture:** Sticky scroll-aware navigation (`PK`), scroll progress bar, mobile menu drawer, About, Selected Work, Technical Capabilities (`01`–`08`), Experience, Achievements, Education & Certifications, Formspree Contact form, and Editorial Footer.
- **Dual-Track Resume Modal:** Role selector for **Cybersecurity & Cloud** (`Resume Cyber.pdf`) and **Full-Stack Engineering** (`Resume FSD.pdf`).
- **Command Palette (`Ctrl + K` / `Cmd + K`):** Instant navigation across sections, project links, resume downloads, and mode switching powered by `cmdk`.
- **Interactive Terminal Mode (`Ctrl + `` ` ``):** Optional CLI experience with boot sequence, `Tab` autocomplete, command history (`↑` / `↓`), `matrix`, `resume`, `achievements`, and portfolio inspection commands.

---

## Tech Stack

- **Framework:** React 18 + TypeScript 5 + Vite 5 (SWC)
- **3D Graphics:** Three.js (vanilla WebGL with full disposal)
- **Styling & Typography:** Tailwind CSS v3 + CSS Custom Properties (`Manrope` + `JetBrains Mono`)
- **UI & Command Palette:** Radix UI primitives, `cmdk`, `lucide-react`
- **Motion:** Centralized `IntersectionObserver` + CSS transition tokens (`src/motion/`)
- **Testing:** Vitest + Testing Library + Playwright

---

## Project Structure

```text
src/
├── components/
│   ├── layout/         # Navbar, MobileMenu, Footer, ScrollProgress, CommandPalette
│   ├── hero/           # HeroSection, HangingBulbsScene, HangingBulbsFallback, HeroContent, HeroActions
│   ├── about/          # AboutSection
│   ├── projects/       # ProjectsSection, FeaturedProject, BlackBoxDiagram, WfaOverviewVisual
│   ├── skills/         # SkillsSection
│   ├── experience/     # ExperienceSection
│   ├── achievements/   # AchievementsSection
│   ├── education/      # EducationSection
│   ├── contact/        # ContactSection
│   ├── portfolio/      # NormalMode, TerminalMode, ResumeModal
│   └── ui/             # SectionHeading + shadcn/ui primitives
├── data/
│   └── portfolio.ts    # Centralized content, case studies, skills, experience, achievements
├── motion/             # motionConfig, Reveal, TextReveal, CursorAmbientLight, hooks
├── pages/              # Index, NotFound
├── index.css           # Design tokens & responsive editorial layout utilities
└── main.tsx
```

---

## Local Development

```bash
# Install dependencies
npm install

# Configure Formspree endpoint in .env (see .env.example)
# VITE_FORMSPREE_ID=your_formspree_id

# Run dev server (http://localhost:8080)
npm run dev

# Run tests, typecheck, and production build
npm test
npx tsc --noEmit
npm run build
```

---

## License

© 2026 Priyanshu Kushwaha. Built with React, TypeScript & Three.js.
