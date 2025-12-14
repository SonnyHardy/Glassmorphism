# Glassmorphism Design System

A production-ready Design System built with **React 19**, **DaisyUI**, **TailwindCSS v4**, and **TypeScript**. Features an Apple-inspired glassmorphism aesthetic with a black background and yellow primary color.

## Features

- **Token-Driven Design**: All components automatically inherit styles from global CSS variables
- **DaisyUI Components**: Built on top of DaisyUI's component primitives
- **Glassmorphism Aesthetic**: Frosted glass effects with blur, subtle borders, and depth
- **Fully Accessible**: WCAG AA compliant with keyboard navigation and screen reader support
- **TypeScript**: Fully typed components for better DX
- **Responsive**: Mobile-first design with responsive utilities
- **Micro-interactions**: Subtle animations and hover effects

## Quick Start

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Design Tokens

All visual styles are driven by CSS variables defined in `src/index.css`. This ensures consistency and makes theming easy.

### Colors

```css
--color-bg: #030305;              /* Background */
--color-primary: #FFD60A;         /* Primary yellow */
--color-text: #E6E6E6;            /* Text color */
--color-muted: #A9A9A9;           /* Muted text */
```

### Glass Effects

```css
--glass-blur: 12px;
--glass-shadow: 0 8px 30px rgba(0,0,0,0.6);
--glass-accent: rgba(255,214,10,0.06);
```

### Spacing, Typography, Motion

See `tokens.json` for the complete token reference.

## DaisyUI Customization

The design system uses a custom DaisyUI theme called `glassmorphism` defined in `src/index.css`:

```css
@plugin "daisyui/theme" {
  name: "glassmorphism";
  default: true;
  color-scheme: dark;

  --color-base-100: #030305;
  --color-primary: #FFD60A;
  /* ... more tokens */
}
```

All DaisyUI components automatically use these tokens, ensuring consistent styling across the application.

## Components

All components are wrappers around DaisyUI primitives with added TypeScript support and icon integration.

### Button

```tsx
import { Button } from './components/Button';
import { Mail } from 'lucide-react';

<Button variant="primary" size="md" icon={Mail}>
  Send Email
</Button>
```

**Props:**
- `variant`: `'primary' | 'secondary' | 'ghost' | 'outline'`
- `size`: `'sm' | 'md' | 'lg'`
- `icon`: Lucide icon component
- `loading`: boolean

### Input

```tsx
import { Input } from './components/Input';
import { Mail } from 'lucide-react';

<Input
  type="email"
  placeholder="Email"
  icon={Mail}
  label="Email Address"
/>
```

**Props:**
- `size`: `'sm' | 'md' | 'lg'`
- `variant`: `'primary' | 'ghost'`
- `icon`: Lucide icon component
- `error`: boolean
- `label`: string

### Card

```tsx
import { Card, CardBody, CardTitle, CardActions } from './components/Card';

<Card glass>
  <CardBody>
    <CardTitle>Card Title</CardTitle>
    <p>Card content</p>
    <CardActions>
      <Button>Action</Button>
    </CardActions>
  </CardBody>
</Card>
```

**Props:**
- `size`: `'xs' | 'sm' | 'md' | 'lg' | 'xl'`
- `glass`: boolean (applies glassmorphism effect)

### Modal

```tsx
import { Modal, ModalActions } from './components/Modal';

const [isOpen, setIsOpen] = useState(false);

<Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="Modal Title">
  <p>Modal content</p>
  <ModalActions>
    <Button onClick={() => setIsOpen(false)}>Close</Button>
  </ModalActions>
</Modal>
```

### Alert

```tsx
import { Alert } from './components/Alert';

<Alert type="success">Operation completed successfully</Alert>
```

**Props:**
- `type`: `'info' | 'success' | 'warning' | 'error'`

### Badge

```tsx
import { Badge } from './components/Badge';

<Badge variant="primary" size="md">New</Badge>
```

### Other Components

- **Tooltip**: Hover tooltips with positioning
- **Toast**: Notification container
- **Loader**: Loading spinners with multiple styles
- **Navbar**: Navigation bar with glass effect

## Icon Usage

This project uses [Lucide React](https://lucide.dev/icons/) exclusively for icons.

```tsx
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';

<Mail size={20} />
```

## Architecture

```
/src
  /components          # Component library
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
  /theme
    ThemeProvider.tsx  # Theme context
  /pages
    SignIn.tsx         # Sign In page
  /styles
    index.css          # Global styles & tokens
  App.tsx
  main.tsx

/tokens.json           # Design token reference
/docs
  DesignGuidelines.md  # Design system docs
```

## Accessibility

All components follow WCAG AA guidelines:

- Proper ARIA attributes
- Keyboard navigation support
- Focus-visible states with yellow glow
- Semantic HTML
- Screen reader support

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Tech Stack

- **React**: 19.2.0
- **TypeScript**: 5.9.3
- **Vite**: 7.2.4
- **TailwindCSS**: 4.1.18
- **DaisyUI**: 5.5.14
- **lucide-react**: 0.561.0

## Contributing

1. Follow the design token system - no hardcoded values
2. Use DaisyUI components as the base
3. Ensure accessibility compliance
4. Add TypeScript types for all props
5. Use lucide-react for icons only

## License

MIT
