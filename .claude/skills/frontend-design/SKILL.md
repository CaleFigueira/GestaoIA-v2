---
name: frontend-design
description: "Create distinctive, production-grade frontend interfaces. Covers visual design (aesthetics, typography, color, motion) AND technical patterns (components, state, performance, accessibility). Use when building or styling any web UI."
---

# Frontend Design & Engineering

Create distinctive, production-grade frontend interfaces with exceptional design AND solid engineering.

## Part 1: Design Thinking

Before coding, commit to a BOLD aesthetic direction:
- **Purpose**: What problem does this interface solve? Who uses it?
- **Tone**: Pick a clear direction: brutally minimal, maximalist, retro-futuristic, organic, luxury, playful, editorial, brutalist, art deco, soft/pastel, industrial, etc.
- **Differentiation**: What makes this UNFORGETTABLE?

**CRITICAL**: Choose a clear conceptual direction and execute with precision. The key is intentionality, not intensity.

## Part 2: Visual Design

### Typography
- Choose distinctive, characterful fonts — avoid generic (Arial, Inter, Roboto)
- Pair a display font with a refined body font
- Clear hierarchy with intentional font size scale

### Color & Theme
- Cohesive palette using CSS variables
- Dominant colors with sharp accents > timid, evenly-distributed palettes
- Avoid cliched schemes (purple gradients on white)

### Motion & Animation
- Focus on high-impact moments: orchestrated page load with staggered reveals
- Scroll-triggered animations and surprising hover states
- CSS-only for HTML; Motion library for React when available
- One well-crafted animation > many scattered micro-interactions

### Spatial Composition
- Unexpected layouts: asymmetry, overlap, diagonal flow, grid-breaking elements
- Generous negative space OR controlled density — both work with intention

### Visual Details
- Atmosphere with gradient meshes, noise textures, geometric patterns
- Layered transparencies, dramatic shadows, decorative borders
- Custom cursors, grain overlays — details that match the aesthetic
- Never default to solid white/gray backgrounds

## Part 3: Component Architecture

- **Composition**: Small, focused components composed together
- **Compound components**: Related components sharing state implicitly
- **Container/Presenter**: Separate data fetching from rendering
- **Custom hooks**: Extract reusable logic into hooks

### State Management
- Local state first (useState) — only lift when needed
- Context for theme, auth, locale (low-frequency updates)
- External store (zustand, redux) only for complex shared state
- Server state via TanStack Query / SWR (never in global store)

## Part 4: Performance

- `React.memo` only when profiler shows re-render issues
- `useMemo`/`useCallback` for expensive computations or stable references
- Lazy load routes and heavy components (`React.lazy` + `Suspense`)
- Virtualize long lists (>100 items)
- Monitor bundle size — split chunks when >250KB
- Optimize images: WebP/AVIF, lazy loading, srcset for responsive

## Part 5: Accessibility (WCAG 2.1)

- Semantic HTML: `<main>`, `<nav>`, `<article>`, `<section>`, `<aside>`
- Headings in order (h1 → h2 → h3, never skip)
- `<button>` for actions, `<a>` for navigation
- Form labels always associated with inputs
- Color contrast 4.5:1 minimum for text
- Keyboard navigation: all interactive elements focusable
- Touch targets: minimum 44x44px
- Screen reader: aria-labels, alt text

## Part 6: CSS Patterns

- CSS Modules or utility-first (Tailwind) — avoid global CSS
- Design tokens for colors, spacing, typography
- Mobile-first responsive design
- Avoid !important — fix specificity at the source

## Rules
- NEVER use generic AI aesthetics or cookie-cutter patterns
- NEVER converge on the same fonts/colors across designs
- Vary themes, fonts, and aesthetics between projects
- Match complexity to vision: maximalist = elaborate, minimalist = precision
- Always consider accessibility alongside aesthetics
- Produce working, production-grade code
