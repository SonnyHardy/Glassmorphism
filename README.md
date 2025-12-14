# Glassmorphism Design System

A production-ready design system built with **React 19**, **TypeScript**, **TailwindCSS v4**, and **Vite**. Featuring an **Apple-inspired glassmorphism aesthetic** with a black background and yellow primary color.

## Features

- **Token-Driven Design**: All styles inherit from global CSS variables
- **Glassmorphism UI**: Frosted glass effects with backdrop blur
- **Fully Accessible**: WCAG AA compliant with keyboard navigation
- **Responsive**: Mobile-first design that works on all devices
- **Type-Safe**: Written in TypeScript for better DX
- **Modern Stack**: React 19, TailwindCSS v4, Vite 7
- **Production-Ready**: Includes tests, documentation, and best practices

## Quick Start

### Prerequisites

- Node.js 20+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd glassmorphism

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
# Type check and build
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
glassmorphism/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Alert/
│   │   ├── Badge/
│   │   ├── Button/
│   │   ├── Card/
│   │   ├── Icon/
│   │   ├── Input/
│   │   ├── Loader/
│   │   ├── Modal/
│   │   ├── Navbar/
│   │   ├── Toast/
│   │   └── Tooltip/
│   ├── pages/               # Page components
│   │   └── SignIn.tsx
│   ├── theme/               # Theme provider
│   │   └── ThemeProvider.tsx
│   ├── index.css            # Global styles & tokens
│   ├── App.tsx
│   └── main.tsx
├── tokens.json              # Design token definitions
├── docs/
│   └── DesignGuidelines.md  # Design system documentation
├── TESTING.md               # Testing guide
└── README.md
```

## Design Tokens

All components use CSS variables defined in `src/index.css`. This allows for runtime theming and consistent styling across the entire application.

### Color Tokens

```css
--color-bg: #030305;              /* Background */
--color-primary: #FFD60A;         /* Primary yellow */
--color-glass-bg: rgba(255,255,255,0.04);
--color-glass-border: rgba(255,255,255,0.08);
--color-text: #E6E6E6;
--color-muted: #A9A9A9;
--color-danger: #FF5252;
--color-success: #3DDC84;
```

### Spacing & Layout

```css
--space-1: 4px;
--space-2: 8px;
--space-3: 12px;
--space-4: 16px;
--space-5: 24px;
--space-6: 32px;
--space-7: 40px;
```

### Motion

```css
--motion-fast: 120ms;
--motion-base: 240ms;
--motion-ease: cubic-bezier(.2,.9,.2,1);
```

See `tokens.json` for the complete token specification.

## Component Library

### Button

Button component with multiple variants and sizes.

```tsx
import { Button } from './components/Button';
import { Mail } from 'lucide-react';

<Button variant="primary" size="md">
  Click me
</Button>

<Button variant="secondary" icon={Mail}>
  Send Email
</Button>
```

**Variants**: `primary`, `secondary`, `ghost`, `outline`
**Sizes**: `sm`, `md`, `lg`

### Input

Text input with icon support and validation states.

```tsx
import { Input } from './components/Input';
import { Mail } from 'lucide-react';

<Input
  label="Email"
  icon={Mail}
  placeholder="you@example.com"
  error="This field is required"
/>
```

### Card

Container with glassmorphism effect.

```tsx
import { Card, CardHeader, CardTitle, CardContent } from './components/Card';

<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
  </CardHeader>
  <CardContent>
    Content goes here
  </CardContent>
</Card>
```

### Modal

Accessible modal dialog with animations.

```tsx
import { Modal, ModalFooter } from './components/Modal';

<Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="Modal Title">
  <p>Modal content</p>
  <ModalFooter>
    <Button onClick={() => setIsOpen(false)}>Close</Button>
  </ModalFooter>
</Modal>
```

### Alert

Contextual feedback messages.

```tsx
import { Alert } from './components/Alert';

<Alert variant="success" title="Success!">
  Your changes have been saved.
</Alert>
```

**Variants**: `info`, `success`, `danger`, `warning`

### Toast

Temporary notifications.

```tsx
import { Toast, ToastContainer } from './components/Toast';

<ToastContainer>
  <Toast variant="success" message="Operation completed!" />
</ToastContainer>
```

### Badge

Small labels for status or categories.

```tsx
import { Badge } from './components/Badge';

<Badge variant="primary">New</Badge>
<Badge variant="success">Active</Badge>
```

### Loader

Loading spinner with customizable size and color.

```tsx
import { Loader } from './components/Loader';

<Loader size="md" variant="primary" label="Loading..." />
```

### Navbar

Navigation bar with glassmorphism.

```tsx
import { Navbar, NavItem, NavLogo } from './components/Navbar';
import { Home, Settings } from 'lucide-react';

<Navbar logo={<NavLogo>MyApp</NavLogo>}>
  <NavItem icon={Home} active>Home</NavItem>
  <NavItem icon={Settings}>Settings</NavItem>
</Navbar>
```

### Tooltip

Contextual help on hover.

```tsx
import { Tooltip } from './components/Tooltip';

<Tooltip content="Helpful information" position="top">
  <Button>Hover me</Button>
</Tooltip>
```

### Icon

Wrapper for lucide-react icons.

```tsx
import { Icon } from './components/Icon';
import { Mail } from 'lucide-react';

<Icon icon={Mail} size="md" />
```

## Using Icons

This project uses [lucide-react](https://lucide.dev/icons/) for all icons. All icons must come from this library.

```tsx
import { Mail, Lock, Check, X } from 'lucide-react';

// Use directly
<Mail className="text-primary" size={20} />

// Or with Icon wrapper
<Icon icon={Mail} size="md" />
```

## Theming

The design system is built on CSS variables, making it easy to customize or extend.

### Customizing Colors

Edit the CSS variables in `src/index.css`:

```css
:root {
  --color-primary: #YOUR_COLOR;
  --color-bg: #YOUR_BG_COLOR;
  /* ... other tokens */
}
```

### Using ThemeProvider

Wrap your app with `ThemeProvider`:

```tsx
import { ThemeProvider } from './theme/ThemeProvider';

function App() {
  return (
    <ThemeProvider>
      <YourApp />
    </ThemeProvider>
  );
}
```

## Accessibility

All components follow WCAG AA guidelines:

- **Keyboard Navigation**: All interactive elements are keyboard accessible
- **Focus Indicators**: Yellow glow on `:focus-visible`
- **ARIA Attributes**: Proper roles, labels, and descriptions
- **Semantic HTML**: Correct element usage
- **Color Contrast**: AA compliant contrast ratios

### Focus Styles

All components have consistent focus styles:

```css
*:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
  box-shadow: 0 0 0 4px rgba(255, 214, 10, 0.2);
}
```

## Testing

See [TESTING.md](./TESTING.md) for complete testing documentation.

### Unit Tests

```bash
# Install test dependencies
npm install --save-dev jest @testing-library/react @testing-library/jest-dom

# Run tests
npm test
```

### Visual Tests

```bash
# Install Playwright
npm install --save-dev @playwright/test

# Run visual tests
npx playwright test
```

## Development

### Scripts

```bash
npm run dev      # Start dev server with HMR
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

### Adding New Components

1. Create component directory in `src/components/`
2. Create `ComponentName.tsx` and `index.ts`
3. Use design tokens for styling
4. Add TypeScript types
5. Include accessibility features
6. Write tests
7. Export from `src/components/index.ts`

Example structure:

```
src/components/NewComponent/
├── NewComponent.tsx
├── index.ts
└── __tests__/
    └── NewComponent.test.tsx
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Write/update tests
5. Submit a pull request

## License

MIT

## Resources

- [TailwindCSS Documentation](https://tailwindcss.com/docs)
- [React Documentation](https://react.dev)
- [Lucide Icons](https://lucide.dev/icons/)
- [Design Guidelines](./docs/DesignGuidelines.md)
- [Testing Guide](./TESTING.md)

## Credits

Built with React, TailwindCSS, and Vite.
Icons by [Lucide](https://lucide.dev).
