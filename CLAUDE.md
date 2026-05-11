# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # start development server at localhost:3000
npm run build    # production build
npm run lint     # ESLint check
npm run start    # serve production build
```

No test suite is configured.

## Architecture

Single-page portfolio built with **Next.js 15 App Router**, **React 19**, **TypeScript**, and **Tailwind CSS v4**.

The entire site renders from one route (`src/app/page.tsx`), which composes seven section components in order: `Navbar → Hero → About → Projects → Skills → Contact → Footer`. There are no other routes.

**Data layer** — all content (projects, skills, nav items, social links, personal info) lives in `src/lib/data.ts` as typed exported constants. Components import directly from there; there is no API, CMS, or server state. To add or edit portfolio content, edit only `src/lib/data.ts`.

**Types** — shared interfaces (`Project`, `SkillCategory`, `NavItem`, `SocialLink`) are in `src/types/index.ts`. `src/types/global.d.ts` declares the CSS module wildcard so TypeScript accepts `import "*.css"`.

**Styling** — all styles are in `src/app/globals.css`. The project does **not** use Tailwind utility classes on components; instead it uses:
- CSS custom properties (design tokens) defined in `:root` — colours (`--berry`, `--bg`, `--fg-*`), fonts (`--font-display`, `--font-body`, `--font-mono`), radii
- Named CSS classes (`.section-inner`, `.eyebrow`, `.project-card`, `.animate-fade-up`, etc.) applied via `className`
- Inline `style` props for one-off values within components
- Responsive grid breakpoints via media queries in `globals.css` targeting classes like `.hero-grid`, `.projects-grid`, `.skills-grid`

Google Fonts (Cormorant Garamond, DM Sans, JetBrains Mono) are loaded via `@import` in `globals.css`.

The path alias `@/` resolves to `src/` (configured in `tsconfig.json`).
