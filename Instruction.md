
You are a senior Frontend Architect and Design System Engineer.

Your task is to **design and implement a complete Design System** for a **React application** using **React + TailwindCSS + CSS variables**, with a strong **Glassmorphism aesthetic inspired by Apple mobile UI**.

⚠️ **Important constraint**:
The entire design system **must be driven by global design tokens** (CSS variables + Tailwind mapping).
All components must **inherit styles automatically** from tokens without redefining colors, spacing, radius, etc. inside each component.

---

## 🎨 Design Direction

* **Visual style**: Glassmorphism (frosted glass, blur, subtle borders, depth, inner glow)
* **Theme**:

    * Background: **Black**
    * Primary color: **Yellow**
* **Apple-like feel**:

    * Minimal UI
    * Soft motion
    * Polished depth
    * Clean typography
* **Icons**: must use **lucide-react** exclusively
  👉 [https://lucide.dev/icons/](https://lucide.dev/icons/)

---

## 🧱 Technical Stack

* React (TypeScript preferred, otherwise JavaScript with JSDoc)
* TailwindCSS v3+
* CSS Variables (`:root`) for runtime theming
* No Storybook (❌ do not generate Storybook or related files)
* Unit tests using Jest + React Testing Library
* Optional visual testing instructions (Playwright), no Storybook

---

## 🎯 Core Objective

Deliver a **production-ready Design System** that includes:

1. **Global design tokens**
2. **Tailwind configuration mapped to tokens**
3. **Reusable React component library**
4. **Page templates (especially Sign In)**
5. **Accessibility, responsiveness, and micro-interactions**
6. **Clear documentation and usage guidelines**

---

## 🧩 Design Tokens (MUST USE EXACT VALUES)

### 🎨 Colors

```css
--color-bg: #030305;
--color-surface: rgba(255,255,255,0.03);
--color-glass-bg: rgba(255,255,255,0.04);
--color-glass-border: rgba(255,255,255,0.08);

--color-primary: #FFD60A;
--color-primary-600: #FFCF00;
--color-on-primary: #0b0b0b;

--color-text: #E6E6E6;
--color-muted: #A9A9A9;

--color-danger: #FF5252;
--color-success: #3DDC84;
```

---

### ✨ Glass Effect Tokens

```css
--glass-blur: 12px;
--glass-shadow: 0 8px 30px rgba(0,0,0,0.6);
--glass-accent: rgba(255,214,10,0.06);
```

---

### 🔤 Typography

```css
--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system;

--type-h1: 32px;
--type-h2: 24px;
--type-body: 16px;
--type-sm: 14px;
```

---

### 📐 Spacing

```css
--space-1: 4px;
--space-2: 8px;
--space-3: 12px;
--space-4: 16px;
--space-5: 24px;
--space-6: 32px;
--space-7: 40px;
```

---

### 🧿 Radius / Z-index

```css
--radius-sm: 6px;
--radius-md: 12px;
--radius-lg: 20px;

--z-modal: 1000;
--z-toast: 1100;
```

---

### 🎞 Motion

```css
--motion-fast: 120ms;
--motion-base: 240ms;
--motion-ease: cubic-bezier(.2,.9,.2,1);
```

---

## 🏗 Required Architecture

Generate the full project structure including:

```
/tokens.json
/src/styles/index.css
/src/theme/ThemeProvider.tsx
/src/components/
  Button/
  Input/
  Card/
  Modal/
  Alert/
  Badge/
  Tooltip/
  Toast/
  Loader/
  Navbar/
  Icon/
src/pages/SignIn.tsx
README.md
docs/DesignGuidelines.md
```

---

## 🎛 Tailwind Requirements

* Extend theme using tokens
* Map colors, spacing, radii, shadows, fonts
* Enable backdrop-blur utilities
* No hardcoded colors in components
* All styles must come from tokens or Tailwind utilities

---

## 🧩 Component Requirements

Each component must:

* Support `variants` (primary, secondary, ghost, outline)
* Support `sizes` (sm, md, lg)
* Respect tokens automatically
* Include keyboard & screen-reader accessibility
* Support icons via lucide-react

### Mandatory Components

* Button
* Input (text, password)
* Card (glass)
* Modal
* Alert
* Badge
* Tooltip
* Toast
* Loader
* Navbar

---

## 🔐 Sign In Page (MANDATORY)

Create a **complete Sign In page** that demonstrates the design system:

* Centered glass card
* Email + password inputs with lucide icons (`Mail`, `Lock`)
* Primary yellow CTA button
* Loading + error states
* Fully responsive
* Accessible (aria, labels, focus-visible)

---

## ♿ Accessibility Rules (MANDATORY)

* WCAG AA contrast compliance
* `:focus-visible` with yellow glow
* Keyboard navigation for all components
* Proper `aria-*` attributes
* Inputs must have labels or aria-labels

---

## ✨ Micro-interactions

* Buttons: hover glow + slight scale
* Inputs: focus border glow
* Modals: fade + scale animation
* Toasts: slide-up animation

---

## 🧪 Testing

* Provide example Jest + RTL tests for:

    * Button
    * Input
    * SignIn page
* Explain how to add Playwright visual tests (no Storybook)

---

## 📘 Documentation

Generate:

* `README.md` explaining setup, usage, theming
* `DesignGuidelines.md` explaining:

    * Design principles
    * Token usage
    * Accessibility rules
    * How to extend the system

---

## ✅ Acceptance Criteria

* Tokens drive the entire UI
* No inline hardcoded styles
* Components are reusable & scalable
* Sign In page is production-ready
* Code is clean, documented, and accessible

---

### Final Instruction:

Generate **all necessary code**, explanations, and examples so the project can be copied and run immediately.
