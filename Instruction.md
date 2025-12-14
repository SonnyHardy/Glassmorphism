Voici **la version modifiée et prête à coller directement dans Claude**, où :

* ❌ **Tailwind seul n’est plus utilisé comme système de composants**
* ✅ **DaisyUI devient la couche de composants principale**
* 🎨 **DaisyUI est entièrement personnalisé via design tokens (CSS variables)**
* 🧠 **Claude doit explicitement utiliser le MCP server `daisyui-docs`**
* ⚠️ Le Design System reste **token-driven**, **global**, **sans styles hardcodés**

---

# ✅ PROMPT FINAL (DAISYUI VERSION)

````md
You are a senior Frontend Architect and Design System Engineer.

Your task is to **design and implement a complete Design System** for a **React application** using **React + DaisyUI + TailwindCSS + CSS variables**, with a strong **Glassmorphism aesthetic inspired by Apple mobile UI**.

⚠️ **Critical constraint**
The Design System **must be built exclusively on top of DaisyUI components**.
You must **customize DaisyUI globally** using **design tokens (CSS variables)** so that:
- All DaisyUI components automatically inherit the visual system
- No component-level color, radius, spacing, or shadow overrides are needed
- No custom UI components should reimplement behavior already provided by DaisyUI

👉 **You MUST use the MCP server `daisyui-docs`** to ensure:
- Correct DaisyUI component APIs
- Proper theming structure
- Valid class usage and variants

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
  👉 https://lucide.dev/icons/

---

## 🧱 Technical Stack

* React (TypeScript preferred)
* TailwindCSS v4.1
* DaisyUI (as the component system)
* CSS Variables (`:root`) for runtime theming

---

## 🎯 Core Objective

Deliver a **production-ready Design System** that includes:

1. **Global design tokens**
2. **DaisyUI theme fully mapped to tokens**
3. **Reusable DaisyUI-based components**
4. **Page templates (Sign In mandatory)**
5. **Accessibility, responsiveness, micro-interactions**
6. **Clear documentation and extension guidelines**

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
````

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

```txt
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
src/pages/SignIn.tsx
README.md
docs/DesignGuidelines.md
```

⚠️ **Important**
All components must internally use **DaisyUI primitives** (`btn`, `input`, `card`, `modal`, `alert`, etc.).
Custom wrappers are allowed ONLY to:

* Add typing
* Add icon slots
* Add logic (loading, validation, accessibility)

---

## 🎛 DaisyUI + Tailwind Requirements

* DaisyUI **must be the primary component layer**
* DaisyUI theme must be fully customized using CSS variables
* Tailwind is used ONLY for:

    * Layout
    * Utilities
    * Responsive behavior
* No hardcoded colors or spacing
* No custom component styling outside tokens
* Enable backdrop-blur utilities for glass effects

---

## 🧩 Component Requirements (DaisyUI-based)

Each component must:

* Use DaisyUI variants:

    * `btn-primary`, `btn-outline`, `btn-ghost`, etc.
* Support sizes (`sm`, `md`, `lg`)
* Automatically inherit tokens
* Be keyboard & screen-reader accessible
* Support lucide-react icons

### Mandatory Components

* Button (DaisyUI `btn`)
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

Build a **complete Sign In page** using DaisyUI components:

* Centered glass card
* Email + password inputs with lucide icons (`Mail`, `Lock`)
* Primary yellow CTA button
* Loading + error states
* Fully responsive
* Accessible (aria, focus-visible, labels)

---

## ♿ Accessibility Rules (MANDATORY)

* WCAG AA contrast
* `:focus-visible` with yellow glow
* Keyboard navigation everywhere
* Proper `aria-*`
* Inputs must have labels or aria-labels

---

## ✨ Micro-interactions

* Buttons: hover glow + slight scale
* Inputs: focus glow
* Modals: fade + scale
* Toasts: slide-up animation

All animations must be token-driven.

---

## 📘 Documentation

Generate:

### README.md

* Setup
* Theming
* DaisyUI customization
* Token usage

### DesignGuidelines.md

* Design principles
* Token system
* Accessibility
* How to extend the system safely

---

## ✅ Acceptance Criteria

* DaisyUI is the only component system
* Tokens drive the entire UI
* No hardcoded styles
* Production-ready Sign In page
* Clean, typed, accessible code

---

### 🔚 Final Instruction

Use **DaisyUI documentation via MCP server `daisyui-docs`**.
Generate **all necessary code and explanations** so the project runs immediately.
