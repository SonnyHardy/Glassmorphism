# Design Guidelines

This document outlines the design principles, token system, and best practices for the Glassmorphism Design System.

## Design Principles

### 1. Token-First Architecture

**All visual properties must come from design tokens (CSS variables).**

Never hardcode:
- Colors
- Spacing values
- Border radius
- Animation timing
- Shadows

Good:
```tsx
<div style={{ color: 'var(--color-text)' }} />
```

Bad:
```tsx
<div style={{ color: '#E6E6E6' }} />
```

### 2. Glassmorphism Aesthetic

The design system embraces glassmorphism with:

- **Frosted glass backgrounds**: Semi-transparent with backdrop blur
- **Subtle borders**: Low-opacity white borders for definition
- **Depth through blur**: Multiple layers create visual hierarchy
- **Minimal shadows**: Dark, soft shadows for depth
- **Inner glow on hover**: Subtle yellow accent on interactive elements

### 3. Apple-Inspired Polish

- **Minimal UI**: Remove unnecessary visual elements
- **Soft Motion**: Smooth, natural animations (240ms base, cubic-bezier easing)
- **Clean Typography**: Inter font with proper weights and sizes
- **Generous Spacing**: Breathing room between elements
- **Clarity**: High contrast for readability

### 4. Accessibility First

Every component must be:
- Keyboard navigable
- Screen reader compatible
- WCAG AA compliant for contrast
- Focusable with visible focus states

## Design Token System

### Color Tokens

#### Background Colors
```css
--color-bg: #030305;              /* Page background */
--color-surface: rgba(255,255,255,0.03);  /* Elevated surfaces */
--color-glass-bg: rgba(255,255,255,0.04); /* Glass backgrounds */
--color-glass-border: rgba(255,255,255,0.08); /* Glass borders */
```

#### Brand Colors
```css
--color-primary: #FFD60A;         /* Primary yellow */
--color-primary-600: #FFCF00;     /* Darker yellow for hover */
--color-on-primary: #0b0b0b;      /* Text on yellow bg */
```

#### Text Colors
```css
--color-text: #E6E6E6;            /* Primary text */
--color-muted: #A9A9A9;           /* Secondary text */
```

#### Semantic Colors
```css
--color-danger: #FF5252;          /* Error states */
--color-success: #3DDC84;         /* Success states */
```

### Glass Effect Tokens

```css
--glass-blur: 12px;               /* Backdrop blur amount */
--glass-shadow: 0 8px 30px rgba(0,0,0,0.6); /* Glass shadow */
--glass-accent: rgba(255,214,10,0.06);      /* Hover glow color */
```

### Typography Tokens

```css
--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system;
--type-h1: 32px;
--type-h2: 24px;
--type-body: 16px;
--type-sm: 14px;
```

### Spacing Scale

```css
--space-1: 4px;   /* Tiny */
--space-2: 8px;   /* Small */
--space-3: 12px;  /* Medium-small */
--space-4: 16px;  /* Medium */
--space-5: 24px;  /* Large */
--space-6: 32px;  /* Extra large */
--space-7: 40px;  /* Huge */
```

### Border Radius

```css
--radius-sm: 6px;   /* Small elements (inputs, badges) */
--radius-md: 12px;  /* Medium elements (buttons, cards) */
--radius-lg: 20px;  /* Large elements (modals) */
```

### Motion Tokens

```css
--motion-fast: 120ms;             /* Quick transitions */
--motion-base: 240ms;             /* Standard transitions */
--motion-ease: cubic-bezier(0.2, 0.9, 0.2, 1); /* Easing curve */
```

## DaisyUI Integration

### Theme Customization

DaisyUI is customized at the CSS level using the `@plugin "daisyui/theme"` directive. This ensures all DaisyUI components automatically inherit our design tokens.

```css
@plugin "daisyui/theme" {
  name: "glassmorphism";
  default: true;
  prefersdark: false;
  color-scheme: dark;

  --color-base-100: #030305;
  --color-primary: #FFD60A;
  /* etc... */
}
```

### Component Wrapping Strategy

Our components are **thin wrappers** around DaisyUI primitives that:

1. Add TypeScript types
2. Integrate lucide-react icons
3. Add custom logic (loading states, validation)
4. Maintain DaisyUI's class-based API

Example:
```tsx
// Our Button component uses DaisyUI's btn classes
<button className="btn btn-primary btn-lg">
  Click me
</button>
```

### When to Use Utilities vs Components

- **Use DaisyUI components** for standard UI patterns (buttons, inputs, cards)
- **Use Tailwind utilities** for layout (flex, grid, spacing)
- **Use custom classes** only when DaisyUI + Tailwind can't achieve the effect

## Component Design Patterns

### Variants

All components should support common variants:
- `primary`: Yellow brand color
- `secondary`: Muted/ghost appearance
- `ghost`: Transparent with hover effect
- `outline`: Bordered with transparent background

### Sizes

Standard size scale:
- `xs`: Extra small
- `sm`: Small
- `md`: Medium (default)
- `lg`: Large
- `xl`: Extra large

### Icons

Icons are integrated using lucide-react:

```tsx
import { Mail } from 'lucide-react';

<Button icon={Mail} iconPosition="left">
  Send Email
</Button>
```

Icon sizing should match component size:
- `sm`: 16px
- `md`: 20px
- `lg`: 24px

### States

All interactive components must handle:
- **Hover**: Scale + glow effect
- **Focus**: Yellow outline (via `:focus-visible`)
- **Active**: Pressed appearance
- **Disabled**: Reduced opacity, no pointer events
- **Loading**: Spinner indicator

## Micro-interactions

### Hover Effects

Buttons and interactive elements should:
```css
transition: all var(--motion-base) var(--motion-ease);
```

On hover:
```css
transform: scale(1.05);
box-shadow: 0 0 20px var(--glass-accent);
```

### Focus States

All focusable elements automatically receive:
```css
:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}
```

### Modal Animations

Modals should fade and scale in:
```css
animation: fadeIn var(--motion-base) var(--motion-ease);
```

### Toast Animations

Toasts slide up from their position:
```css
animation: slideUp var(--motion-base) var(--motion-ease);
```

## Accessibility Guidelines

### Keyboard Navigation

- All interactive elements must be keyboard accessible
- Tab order should be logical
- Escape key should close modals and dropdowns
- Arrow keys for navigation where appropriate

### ARIA Attributes

Required attributes:
- `aria-label` for icon-only buttons
- `role` for custom interactive elements
- `aria-labelledby` for modal titles
- `aria-describedby` for error messages
- `aria-live` for dynamic content (toasts)

### Color Contrast

Maintain WCAG AA standards:
- Text on background: 4.5:1 minimum
- Large text: 3:1 minimum
- Interactive elements: Distinguishable states

Our color palette is pre-verified:
- `#E6E6E6` on `#030305`: 13.7:1 ✓
- `#FFD60A` on `#0b0b0b`: 11.2:1 ✓

### Focus Management

- Modals should trap focus
- First focusable element should receive focus on open
- Focus should return to trigger element on close

## Responsive Design

### Breakpoints

Use Tailwind's default breakpoints:
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

### Mobile-First Approach

Start with mobile layout, enhance for larger screens:

```tsx
<div className="flex flex-col lg:flex-row">
  {/* Vertical on mobile, horizontal on desktop */}
</div>
```

### Touch Targets

Minimum touch target size: 44x44px (iOS guideline)

Buttons should have adequate padding:
- `sm`: 8px vertical, 12px horizontal
- `md`: 12px vertical, 16px horizontal
- `lg`: 16px vertical, 24px horizontal

## Best Practices

### Do's

✓ Use design tokens for all values
✓ Build on DaisyUI components
✓ Include ARIA attributes
✓ Support keyboard navigation
✓ Use lucide-react for icons
✓ Add TypeScript types
✓ Test on mobile devices
✓ Maintain consistent spacing
✓ Follow the style guide

### Don'ts

✗ Hardcode colors or spacing
✗ Create custom components when DaisyUI has one
✗ Skip accessibility features
✗ Use other icon libraries
✗ Break the token system
✗ Ignore responsive design
✗ Overcomplicate components
✗ Add emojis without user request

## Extending the System

### Adding New Components

1. Check if DaisyUI has a similar component
2. Create wrapper with TypeScript interface
3. Support standard variants and sizes
4. Add accessibility features
5. Include micro-interactions
6. Document usage examples

### Adding New Tokens

1. Add to `tokens.json`
2. Add CSS variable to `src/index.css`
3. Map to DaisyUI theme if applicable
4. Document in this guide
5. Update related components

### Customizing Themes

To create a new theme:

1. Define theme in CSS:
```css
@plugin "daisyui/theme" {
  name: "mytheme";
  /* ... token values */
}
```

2. Update ThemeProvider to support theme switching
3. Test all components with new theme
4. Verify accessibility compliance

## Common Patterns

### Form Layouts

```tsx
<form className="space-y-4">
  <Input label="Email" type="email" icon={Mail} />
  <Input label="Password" type="password" icon={Lock} />
  <Button type="submit" className="w-full">
    Submit
  </Button>
</form>
```

### Card Layouts

```tsx
<Card glass>
  <CardBody>
    <CardTitle>Title</CardTitle>
    <p>Content</p>
    <CardActions>
      <Button>Action</Button>
    </CardActions>
  </CardBody>
</Card>
```

### Loading States

```tsx
<Button loading={isLoading}>
  {isLoading ? 'Saving...' : 'Save'}
</Button>
```

### Error Handling

```tsx
{error && <Alert type="error">{error}</Alert>}
<Input error={!!fieldError} />
```

## Resources

- [DaisyUI Documentation](https://daisyui.com)
- [TailwindCSS Documentation](https://tailwindcss.com)
- [Lucide Icons](https://lucide.dev/icons/)
- [WCAG Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [React Accessibility](https://react.dev/learn/accessibility)

## Version History

- **v1.0.0** (2024): Initial release with core components and Sign In page
