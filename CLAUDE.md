# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a **Glassmorphism Design System** built with React 19, TypeScript, TailwindCSS v4, and Vite. The project implements an Apple-inspired glassmorphism aesthetic with a black background and yellow primary color.

## Development Commands

```bash
# Start development server with HMR
npm run dev

# Build for production (runs TypeScript check first)
npm run build

# Run ESLint
npm run lint

# Preview production build
npm run preview
```

## Design System Architecture

### Token-Driven Design Philosophy

**CRITICAL**: This entire design system is driven by **global design tokens** defined in CSS variables. All components **must inherit styles automatically** from tokens without hardcoding colors, spacing, radius, etc.

### Design Tokens (Required Values)

All components must use these exact token values:

#### Colors
- Background: `#030305` (`--color-bg`)
- Glass surface: `rgba(255,255,255,0.03)` (`--color-surface`)
- Glass background: `rgba(255,255,255,0.04)` (`--color-glass-bg`)
- Glass border: `rgba(255,255,255,0.08)` (`--color-glass-border`)
- Primary: `#FFD60A` (`--color-primary`)
- Primary hover: `#FFCF00` (`--color-primary-600`)
- Text on primary: `#0b0b0b` (`--color-on-primary`)
- Text: `#E6E6E6` (`--color-text`)
- Muted text: `#A9A9A9` (`--color-muted`)
- Danger: `#FF5252`
- Success: `#3DDC84`

#### Glass Effects
- Blur: `12px` (`--glass-blur`)
- Shadow: `0 8px 30px rgba(0,0,0,0.6)` (`--glass-shadow`)
- Accent: `rgba(255,214,10,0.06)` (`--glass-accent`)

#### Typography
- Font family: `'Inter', ui-sans-serif, system-ui, -apple-system` (`--font-sans`)
- H1: `32px`, H2: `24px`, Body: `16px`, Small: `14px`

#### Spacing
- `--space-1` through `--space-7`: 4px, 8px, 12px, 16px, 24px, 32px, 40px

#### Radius
- Small: `6px`, Medium: `12px`, Large: `20px`

#### Motion
- Fast: `120ms`, Base: `240ms`
- Easing: `cubic-bezier(.2,.9,.2,1)`

### Component Requirements

Every component must:
- Support **variants** (primary, secondary, ghost, outline)
- Support **sizes** (sm, md, lg)
- Use **lucide-react** exclusively for icons (https://lucide.dev/icons/)
- Implement keyboard navigation and screen-reader accessibility
- Include `:focus-visible` with yellow glow effect
- Implement micro-interactions (hover glow, scale transitions)
- Be fully responsive

### Mandatory Components to Implement

- Button
- Input (text, password with icons)
- Card (glassmorphism style)
- Modal
- Alert
- Badge
- Tooltip
- Toast
- Loader
- Navbar
- Icon wrapper

## TailwindCSS Configuration

TailwindCSS v4.1 is configured via Vite plugin (`@tailwindcss/vite`). The theme must:
- Extend with design tokens mapped from CSS variables
- Enable backdrop-blur utilities
- Map colors, spacing, radii, shadows, and fonts to tokens
- **Never use hardcoded color values in components**

## Accessibility Requirements (Mandatory)

- WCAG AA contrast compliance
- `:focus-visible` states with yellow glow
- Full keyboard navigation support
- Proper `aria-*` attributes on all interactive elements
- All inputs must have labels or `aria-label`

## Sign In Page

A complete, production-ready Sign In page demonstrating the design system:
- Centered glass card with backdrop blur
- Email and password inputs with lucide icons (`Mail`, `Lock`)
- Primary yellow CTA button
- Loading and error states
- Fully responsive and accessible

## Tech Stack

- **React**: 19.2.0 (latest with Strict Mode enabled)
- **TypeScript**: 5.9.3
- **Vite**: 7.2.4 (build tool with HMR)
- **TailwindCSS**: 4.1.18 (utility-first CSS)
- **lucide-react**: 0.561.0 (icon library)
- **ESLint**: Configured for React with hooks and refresh plugins

## Project Structure

```
/src
  /styles
    index.css          # Global styles and CSS variables
  /theme
    ThemeProvider.tsx  # Theme context provider
  /components
    /Button
    /Input
    /Card
    /Modal
    /Alert
    /Badge
    /Tooltip
    /Toast
    /Loader
    /Navbar
    /Icon
  /pages
    SignIn.tsx         # Sign in page template
  App.tsx
  main.tsx

/tokens.json           # Design token definitions
/docs
  DesignGuidelines.md  # Design system documentation
```

## Key Development Principles

1. **Token-first**: Always use CSS variables through Tailwind utilities
2. **No hardcoded values**: Colors, spacing, and timing must come from tokens
3. **Apple-like polish**: Subtle animations, clean typography, depth through blur
4. **Icon consistency**: Only use lucide-react icons
5. **Accessibility-first**: Build with keyboard and screen readers in mind
