# Design Guidelines

This document outlines the design principles, token usage, accessibility rules, and extension guidelines for the Glassmorphism Design System.

## Table of Contents

1. [Design Principles](#design-principles)
2. [Design Tokens](#design-tokens)
3. [Glassmorphism Effect](#glassmorphism-effect)
4. [Typography](#typography)
5. [Color System](#color-system)
6. [Spacing & Layout](#spacing--layout)
7. [Motion & Animation](#motion--animation)
8. [Accessibility Guidelines](#accessibility-guidelines)
9. [Component Patterns](#component-patterns)
10. [Extending the System](#extending-the-system)

---

## Design Principles

### 1. Token-Driven Everything

**All visual properties must derive from design tokens.** Never hardcode colors, spacing, or timing values directly in components.

```tsx
// ✅ Good - Uses design tokens
<div className="bg-primary text-on-primary rounded-md p-4" />

// ❌ Bad - Hardcoded values
<div className="bg-[#FFD60A] text-[#0b0b0b] rounded-[12px] p-[16px]" />
```

### 2. Glassmorphism Aesthetic

Inspired by Apple's design language:
- **Frosted glass effects** with backdrop blur
- **Subtle borders** using semi-transparent whites
- **Depth through layering** and shadow
- **Minimal, clean interfaces**
- **Smooth, natural animations**

### 3. Accessibility First

Every component must be:
- Keyboard navigable
- Screen reader friendly
- WCAG AA compliant
- Touch-friendly (44px minimum touch targets)

### 4. Mobile-First Responsive

Design for small screens first, then enhance for larger viewports.

### 5. Consistency Over Novelty

Reuse existing patterns. Only introduce new patterns when absolutely necessary.

---

## Design Tokens

### Token Architecture

Tokens are defined in three layers:

1. **Base Tokens** (`tokens.json`): Raw values
2. **CSS Variables** (`:root` in `src/index.css`): Runtime-accessible values
3. **Tailwind Theme** (`@theme` in `src/index.css`): Utility class mappings

### Token Categories

#### Colors

```css
/* Background */
--color-bg: #030305;           /* Main background (near black) */
--color-surface: rgba(255,255,255,0.03);  /* Elevated surface */

/* Glass Effect */
--color-glass-bg: rgba(255,255,255,0.04);
--color-glass-border: rgba(255,255,255,0.08);
--glass-accent: rgba(255,214,10,0.06);  /* Yellow tinted glass */

/* Brand */
--color-primary: #FFD60A;      /* Yellow - primary brand color */
--color-primary-600: #FFCF00;  /* Hover state */
--color-on-primary: #0b0b0b;   /* Text on primary */

/* Text */
--color-text: #E6E6E6;         /* Primary text */
--color-muted: #A9A9A9;        /* Secondary/muted text */

/* Semantic */
--color-danger: #FF5252;       /* Errors, destructive actions */
--color-success: #3DDC84;      /* Success states */
```

#### Spacing Scale

Based on 4px base unit:

```css
--space-1: 4px;   /* 0.25rem - Tight spacing */
--space-2: 8px;   /* 0.5rem - Close elements */
--space-3: 12px;  /* 0.75rem - Default gap */
--space-4: 16px;  /* 1rem - Standard spacing */
--space-5: 24px;  /* 1.5rem - Section spacing */
--space-6: 32px;  /* 2rem - Large spacing */
--space-7: 40px;  /* 2.5rem - Extra large spacing */
```

#### Border Radius

```css
--radius-sm: 6px;   /* Small elements (badges, chips) */
--radius-md: 12px;  /* Default (buttons, inputs, cards) */
--radius-lg: 20px;  /* Large containers */
```

#### Motion Timing

```css
--motion-fast: 120ms;   /* Quick interactions (hover, focus) */
--motion-base: 240ms;   /* Standard transitions */
--motion-ease: cubic-bezier(.2,.9,.2,1);  /* Apple-like easing */
```

### Using Tokens in Components

#### In Tailwind Classes

```tsx
<Button className="bg-primary text-on-primary rounded-md p-4" />
```

#### In CSS

```css
.custom-element {
  background: var(--color-glass-bg);
  border: 1px solid var(--color-glass-border);
  border-radius: var(--radius-md);
  padding: var(--space-4);
  transition-duration: var(--motion-base);
  transition-timing-function: var(--motion-ease);
}
```

---

## Glassmorphism Effect

### Glass Utility Class

The `.glass` utility provides the core glassmorphism effect:

```css
.glass {
  background: var(--color-glass-bg);
  border: 1px solid var(--color-glass-border);
  backdrop-filter: blur(var(--glass-blur));
  -webkit-backdrop-filter: blur(var(--glass-blur));
  box-shadow: var(--glass-shadow);
}
```

### Usage

```tsx
<div className="glass rounded-lg p-6">
  Frosted glass container
</div>
```

### Variants

**Glass Accent** - Tinted with primary color:

```tsx
<div className="glass-accent rounded-lg p-6">
  Subtle yellow tint
</div>
```

### Best Practices

1. **Layer glass over dark backgrounds** for best effect
2. **Don't nest too many glass layers** - max 2-3 levels
3. **Ensure sufficient contrast** for text on glass
4. **Test on various backgrounds** to ensure readability

---

## Typography

### Font Stack

```css
--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system;
```

Import Inter font in your HTML:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
```

### Type Scale

```css
--type-h1: 32px;   /* Page titles */
--type-h2: 24px;   /* Section headings */
--type-body: 16px; /* Body text */
--type-sm: 14px;   /* Secondary text */
```

### Typography Hierarchy

```tsx
// Page Title
<h1 className="text-h1 font-semibold text-text">Page Title</h1>

// Section Heading
<h2 className="text-h2 font-semibold text-text">Section</h2>

// Body Text
<p className="text-body text-text">Body content</p>

// Small Text
<p className="text-sm text-muted">Helper text</p>
```

### Font Weights

- **400 (Regular)**: Body text
- **500 (Medium)**: Buttons, emphasis
- **600 (Semibold)**: Headings
- **700 (Bold)**: Strong emphasis (use sparingly)

---

## Color System

### Color Usage Rules

1. **Background**: Always use `--color-bg` for main backgrounds
2. **Primary Actions**: Use `--color-primary` for CTAs and important actions
3. **Text**: Use `--color-text` for primary text, `--color-muted` for secondary
4. **Glass**: Use glass colors for elevated surfaces
5. **Semantic**: Use danger/success colors only for their intended purposes

### Color Contrast

Minimum contrast ratios (WCAG AA):
- **Normal text**: 4.5:1
- **Large text (18px+)**: 3:1
- **UI components**: 3:1

Current system meets these requirements:
- `--color-text` on `--color-bg`: ~12:1
- `--color-on-primary` on `--color-primary`: ~10:1
- `--color-text` on glass: ~8:1

### Dark Mode Only

This design system is intentionally dark-only. The glassmorphism effect works best on dark backgrounds. If light mode is needed in the future, create a separate token set.

---

## Spacing & Layout

### Spacing Principles

1. **Use the spacing scale** - Don't create custom spacing values
2. **Be consistent** - Same spacing for same relationships
3. **Use white space** - Don't be afraid of space
4. **Vertical rhythm** - Maintain consistent vertical spacing

### Common Spacing Patterns

```tsx
// Card padding
<Card className="p-6">  {/* --space-6 (32px) */}

// Section spacing
<section className="space-y-5">  {/* --space-5 (24px) between children */}

// Button gap with icon
<Button className="gap-2">  {/* --space-2 (8px) */}

// Form field spacing
<div className="space-y-4">  {/* --space-4 (16px) */}
```

### Layout Patterns

#### Centered Content

```tsx
<div className="min-h-screen flex items-center justify-center p-4">
  <Card className="w-full max-w-md">
    {/* Centered card */}
  </Card>
</div>
```

#### Stack

```tsx
<div className="flex flex-col gap-4">
  {/* Vertically stacked items */}
</div>
```

#### Inline

```tsx
<div className="flex items-center gap-2">
  {/* Horizontally aligned items */}
</div>
```

---

## Motion & Animation

### Animation Principles

1. **Purposeful**: Every animation should have a reason
2. **Smooth**: Use the motion easing curve
3. **Quick**: Keep animations under 300ms
4. **Respectful**: Honor `prefers-reduced-motion`

### Transition Utilities

```tsx
// Fast transitions (120ms) - hover, focus
<button className="transition-fast hover:scale-105">

// Base transitions (240ms) - modals, drawers
<div className="transition-base opacity-0 hover:opacity-100">
```

### Common Animations

#### Hover Scale

```tsx
<Button className="hover:scale-[1.02] active:scale-[0.98] transition-fast">
  Click me
</Button>
```

#### Fade In

```tsx
<div className="animate-fade-in">
  Content
</div>

<style>
  @keyframes fade-in {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  .animate-fade-in {
    animation: fade-in var(--motion-base) var(--motion-ease);
  }
</style>
```

#### Slide Up (Toast)

```tsx
<Toast className="animate-slide-up" />

<style>
  @keyframes slide-up {
    from { transform: translateY(8px); opacity: 0; }
    to { transform: translateY(0); opacity: 1; }
  }
  .animate-slide-up {
    animation: slide-up var(--motion-base) var(--motion-ease);
  }
</style>
```

---

## Accessibility Guidelines

### Keyboard Navigation

All interactive elements must be keyboard accessible:

1. **Tab order**: Logical and predictable
2. **Enter/Space**: Activate buttons and links
3. **Escape**: Close modals and dropdowns
4. **Arrow keys**: Navigate lists and menus

### Focus Management

```tsx
// Always show focus indicator
<button className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
  Accessible button
</button>
```

Default focus styles:

```css
*:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
  box-shadow: 0 0 0 4px rgba(255, 214, 10, 0.2);
}
```

### ARIA Attributes

#### Labels

```tsx
// Visible label
<Input label="Email" id="email" />

// Hidden label
<button aria-label="Close modal">
  <X />
</button>
```

#### Roles

```tsx
<div role="dialog" aria-modal="true" aria-labelledby="modal-title">
  <h2 id="modal-title">Modal Title</h2>
</div>
```

#### States

```tsx
<button aria-pressed={isActive}>
  Toggle
</button>

<Input aria-invalid={!!error} aria-describedby="error-id" />
```

### Screen Reader Support

1. **Use semantic HTML**: `<button>`, `<nav>`, `<main>`, etc.
2. **Provide text alternatives**: alt text, aria-label
3. **Announce dynamic changes**: role="alert", aria-live
4. **Hide decorative content**: aria-hidden="true"

### Color Independence

Never rely on color alone to convey information:

```tsx
// ✅ Good - Icon + color
<Alert variant="danger" icon={XCircle}>
  Error message
</Alert>

// ❌ Bad - Color only
<div className="text-danger">
  Error message
</div>
```

---

## Component Patterns

### Variant Pattern

Components should support common variants:

```tsx
export interface ComponentProps {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
}
```

### Composition Pattern

Build complex components from simple ones:

```tsx
<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
  </CardHeader>
  <CardContent>Content</CardContent>
  <CardFooter>
    <Button>Action</Button>
  </CardFooter>
</Card>
```

### Controlled vs Uncontrolled

Support both patterns when appropriate:

```tsx
// Controlled
<Input value={value} onChange={setValue} />

// Uncontrolled
<Input defaultValue="Initial" />
```

### Forwarding Refs

Always forward refs for complex components:

```tsx
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (props, ref) => {
    return <button ref={ref} {...props} />;
  }
);
```

---

## Extending the System

### Adding New Tokens

1. **Add to `tokens.json`**:
```json
{
  "colors": {
    "info": "#3B82F6"
  }
}
```

2. **Add CSS variable**:
```css
:root {
  --color-info: #3B82F6;
}
```

3. **Map to Tailwind**:
```css
@theme {
  --color-info: var(--color-info);
}
```

4. **Use in components**:
```tsx
<div className="bg-info text-white" />
```

### Creating New Components

Follow this checklist:

- [ ] Use design tokens (no hardcoded values)
- [ ] Support variants and sizes
- [ ] Include TypeScript types
- [ ] Forward refs
- [ ] Add ARIA attributes
- [ ] Support keyboard navigation
- [ ] Test with screen reader
- [ ] Write unit tests
- [ ] Document usage
- [ ] Export from `components/index.ts`

### Component Template

```tsx
import React, { HTMLAttributes } from 'react';

export interface NewComponentProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
}

export const NewComponent = React.forwardRef<HTMLDivElement, NewComponentProps>(
  ({ variant = 'primary', size = 'md', className = '', ...props }, ref) => {
    const variantStyles = {
      primary: 'bg-primary text-on-primary',
      secondary: 'glass text-text',
    };

    const sizeStyles = {
      sm: 'p-2 text-sm',
      md: 'p-4 text-base',
      lg: 'p-6 text-lg',
    };

    return (
      <div
        ref={ref}
        className={`${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
        {...props}
      />
    );
  }
);

NewComponent.displayName = 'NewComponent';
```

### Modifying Existing Components

1. **Don't break existing APIs** - Add new props, don't change existing ones
2. **Update tests** - Add tests for new functionality
3. **Update documentation** - Document new features
4. **Check accessibility** - Ensure changes don't break a11y

### Custom Utilities

Add custom Tailwind utilities in `src/index.css`:

```css
@layer utilities {
  .glass-strong {
    background: rgba(255, 255, 255, 0.08);
    border: 1px solid rgba(255, 255, 255, 0.12);
    backdrop-filter: blur(20px);
  }
}
```

---

## Best Practices Summary

1. ✅ Always use design tokens
2. ✅ Build accessible components
3. ✅ Test with keyboard and screen readers
4. ✅ Keep animations smooth and purposeful
5. ✅ Maintain consistent spacing
6. ✅ Use semantic HTML
7. ✅ Write comprehensive tests
8. ✅ Document component usage

---

## Resources

- **Component Documentation**: See individual component files
- **Accessibility**: [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- **Motion**: [Material Motion](https://m3.material.io/styles/motion/overview)
- **Icons**: [Lucide Icons](https://lucide.dev/icons/)

---

## Questions?

For questions or suggestions about these guidelines, please open an issue in the repository.
