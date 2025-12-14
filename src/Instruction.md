
You are a senior Frontend Architect and Design System Engineer.

Context:
- Project uses React + Vite + TypeScript + TailwindCSS.
- We will use **shadcn-ui** as the single component layer (NOT DaisyUI, NOT custom component libraries).
- Use the MCP server **"shadcn-ui"** for component demos and installation.
- **Important constraint:** shadcn-ui will generate the components. Do NOT change or restyle the generated component files themselves. Instead, implement the entire visual design system by **only editing CSS variables in the project's index.css** (global tokens). This ensures we can keep updates from shadcn intact while globally theming via variables.

Goal:
- Provide a production-ready token-driven Design System based on **Glassmorphism**, theme **black (background)** + **yellow (primary)**.
- Use **lucide-react** for icons in components and Sign-In page.
- Implement a full **SignIn** page using shadcn-ui components.
- Provide Jest + React Testing Library examples for Button, Input, SignIn.
- Explain how to install shadcn components and how you used `get_component_demo` for each.

MCP workflow (must be followed):
1. **List all shadcn-ui components required** for this DS (see list below). Return the list in the response.
2. For each component in the list, **invoke the MCP tool `get_component_demo`** to fetch an official usage/demo snippet. Use these demos to confirm prop names, usage patterns and variants.
3. Install/generate the components (via `shadcn` generator or using the MCP `shadcn-ui` server flow).
4. **Do not alter** the generated component files. Instead, implement all visual changes by editing only the global CSS variables (index.css) provided below.
5. Provide a SignIn page that composes the installed shadcn components and uses `lucide-react` icons. Provide final code for `src/pages/SignIn.tsx`.
6. Provide test examples and run instructions.

List of components to install (shadcn-ui exact primitives):
- Button
- Input / Form / FormField / FormControl / FormMessage
- Card
- Dialog (Modal)
- Alert
- Badge
- Tooltip
- Toast
- Spinner / Loader
- Navbar / Navigation Menu
- Icons wrapper (component that uses lucide-react)
- Checkbox / Switch (for "remember me")
- Label / Textarea (if the SignIn example needs note)
(If shadcn has slightly different names, use the canonical shadcn primitives; use `get_component_demo` to confirm exact import names.)

Theming & Tokens:
- Use the following design tokens (exact values). Put them into the root of `index.css` as CSS variables. Use only these tokens to theme components. Add any helper tokens (glass-blur, glass-shadow, glass-accent) required for glassmorphism.

**Design tokens — exact values**


/* Colors */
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

/* Glass tokens */
--glass-blur: 12px;
--glass-shadow: 0 8px 30px rgba(0,0,0,0.6);
--glass-accent: rgba(255,214,10,0.06);

/* Typography */
--font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system;
--type-h1: 32px;
--type-h2: 24px;
--type-body: 16px;
--type-sm: 14px;

/* Spacing */
--space-1: 4px;
--space-2: 8px;
--space-3: 12px;
--space-4: 16px;
--space-5: 24px;
--space-6: 32px;
--space-7: 40px;

/* Radii & z-index */
--radius-sm: 6px;
--radius-md: 12px;
--radius-lg: 20px;
--z-modal: 1000;
--z-toast: 1100;

/* Motion */
--motion-fast: 120ms;
--motion-base: 240ms;
--motion-ease: cubic-bezier(.2,.9,.2,1);

````

Index.css update:
- Replace the project's current `index.css` variables with the following complete file. **This is the only file you should change to apply the visual theme.**

**REPLACE `src/styles/index.css` CONTENT WITH:**
```css
@import "tailwindcss";
@import "tw-animate-css";

@custom-variant dark (&:is(.dark *));

/* Global tokens for the ShadCN-based Design System (Glassmorphism Black/Yellow) */
:root {
  /* Radii */
  --radius: 0.625rem;
  --radius-sm: 6px;
  --radius-md: 12px;
  --radius-lg: 20px;

  /* Colors */
  --background: #030305;                 /* main background */
  --foreground: #E6E6E6;                 /* on-surface text */
  --card: rgba(255,255,255,0.02);        /* subtle card */
  --card-foreground: #E6E6E6;
  --popover: rgba(255,255,255,0.02);
  --popover-foreground: #E6E6E6;

  --primary: #FFD60A;
  --primary-600: #FFCF00;
  --primary-foreground: #0b0b0b;

  --secondary: rgba(255,255,255,0.04);
  --secondary-foreground: #E6E6E6;

  --muted: #A9A9A9;
  --muted-foreground: #A9A9A9;

  --accent: rgba(255,214,10,0.06);
  --accent-foreground: #E6E6E6;

  --destructive: #FF5252;

  --border: rgba(255,255,255,0.06);
  --input: rgba(255,255,255,0.03);
  --ring: rgba(255,214,10,0.18);

  /* Glass */
  --glass-blur: 12px;
  --glass-shadow: 0 8px 30px rgba(0,0,0,0.6);
  --glass-accent: rgba(255,214,10,0.06);

  /* Charts / misc */
  --chart-1: #FFD60A;
  --chart-2: #FFCF00;
  --chart-3: #E6E6E6;
  --chart-4: #3DDC84;
  --chart-5: #FF5252;

  /* Sidebar / nav */
  --sidebar: rgba(255,255,255,0.02);
  --sidebar-foreground: #E6E6E6;
  --sidebar-primary: #FFD60A;
  --sidebar-primary-foreground: #0b0b0b;
  --sidebar-border: rgba(255,255,255,0.04);
  --sidebar-ring: rgba(255,214,10,0.12);

  /* Typography */
  --font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system;
  --type-h1: 32px;
  --type-h2: 24px;
  --type-body: 16px;
  --type-sm: 14px;

  /* Spacing */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 24px;
  --space-6: 32px;
  --space-7: 40px;

  /* Motion */
  --motion-fast: 120ms;
  --motion-base: 240ms;
  --motion-ease: cubic-bezier(.2,.9,.2,1);
}

/* Optional .light override if you want a light mode; keep parity if needed */
.light {
  /* mirror dark tokens (or provide a light palette if desired) */
  --background: #f8fafc;
  --foreground: #0f172a;
  --card: #ffffff;
  --card-foreground: #0f172a;
  --primary: #FFB800;
  --primary-600: #FFA500;
  --primary-foreground: #0b0b0b;
  --border: rgba(15,23,42,0.06);
  --input: rgba(15,23,42,0.04);
  --ring: rgba(255,184,0,0.12);
}

/* Shadcn / Tailwind token mapping layer (keeps rest of token names used by components) */
@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);

  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);

  --color-popover: var(--popover);
  --color-popover-foreground: var(--popover-foreground);

  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);

  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);

  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);

  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);

  --color-destructive: var(--destructive);

  --color-border: var(--border);
  --color-input: var(--input);
  --color-ring: var(--ring);

  --radius-sm: var(--radius-sm);
  --radius-md: var(--radius-md);
  --radius-lg: var(--radius-lg);
}

/* Keep dark class if your app toggles it; but main design is dark-by-default */
.dark {
  --background: #030305;
  --foreground: #E6E6E6;
  --card: rgba(255,255,255,0.02);
  --card-foreground: #E6E6E6;
  --popover: rgba(255,255,255,0.02);
  --popover-foreground: #E6E6E6;

  --primary: #FFD60A;
  --primary-600: #FFCF00;
  --primary-foreground: #0b0b0b;

  --secondary: rgba(255,255,255,0.04);
  --secondary-foreground: #E6E6E6;

  --muted: #A9A9A9;
  --muted-foreground: #A9A9A9;

  --border: rgba(255,255,255,0.06);
  --input: rgba(255,255,255,0.03);
  --ring: rgba(255,214,10,0.18);
}

@layer base {
  * {
    @apply border-border outline-ring/50;
  }
  body {
    @apply bg-[var(--color-background)] text-[var(--color-foreground)] font-sans;
    background-color: var(--color-background);
    color: var(--color-foreground);
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  /* Glass card helper class for shadcn components */
  .glass-card {
    background: linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01));
    border: 1px solid var(--color-border);
    backdrop-filter: blur(var(--glass-blur));
    -webkit-backdrop-filter: blur(var(--glass-blur));
    box-shadow: var(--glass-shadow);
    border-radius: var(--radius-lg);
    color: var(--card-foreground);
  }

  /* Focus visible consistent ring */
  :focus-visible {
    outline: none;
    box-shadow: 0 0 0 4px var(--ring);
  }

  /* Button primary override helper (applies to shadcn btn classes via css vars) */
  .btn-primary, .btn[data-variant="primary"] {
    background-color: var(--color-primary);
    color: var(--color-primary-foreground);
    border-radius: var(--radius-md);
    transition: transform var(--motion-fast) var(--motion-ease), box-shadow var(--motion-fast) var(--motion-ease);
  }
  .btn-primary:hover, .btn[data-variant="primary"]:hover {
    transform: scale(1.02);
    box-shadow: 0 10px 30px rgba(255,214,10,0.08);
  }

  /* Input focus glass glow */
  .input:focus {
    box-shadow: 0 0 0 4px var(--ring), inset 0 1px 0 rgba(255,255,255,0.02);
    border-color: var(--color-primary);
  }
}
````

Implementation requirements:

* Use the MCP `shadcn-ui` server to generate the listed components.
* For each component listed earlier:

    1. Run `get_component_demo` via MCP to collect a usage demo/snippet.
    2. Confirm how to import and use it in React + TS.
    3. Install/generate the component in `src/components` using the shadcn flow.
* After components are generated, do NOT edit their files. Instead:

    * Ensure the components use the classes or CSS-variable-driven tokens that shadcn components expose.
    * If a tiny wrapper is needed (TypeScript types, an icon slot, or to set `data-variant`), create a minimal wrapper that **does not change styling** but sets correct attributes / props. The styling must come from CSS variables above.
* **SignIn page**: provide `src/pages/SignIn.tsx` using shadcn components (Card, Form/Input, Button, Checkbox, Toast for errors) and icons from `lucide-react` (`Mail`, `Lock`). The sign-in form must:

    * Show loading state on submit (disable button and show spinner)
    * Show error toast if login fails
    * Be accessible (labels, aria-invalid, focus order)
    * Be responsive (uses shadcn layout utilities)

Deliverables (what you must return in the response):

1. The list of components installed.
3. The exact changes made to `src/styles/index.css` (the full file content — provided above; state that you replaced the file with it).
4. The `src/pages/SignIn.tsx` full source code (TypeScript + React) using shadcn components and lucide-react. Use only the shadcn primitives + minimal wrappers (if any).
5. Two small example wrapper components if necessary (Icon wrapper using lucide-react; Button wrapper only to set `data-variant="primary"`).
7. Instructions to run locally (install shadcn components, npm install, npm run dev).
8. Acceptance checklist showing that no component file was restyled — only `index.css` changed.

Acceptance criteria:

* All visual theme changes are achieved **only** via the provided `index.css`.
* SignIn uses shadcn components directly and visually respects the black/yellow glass theme.
* Buttons, inputs and cards show glass blur, yellow primary color, and accessible focus rings.
* Tests exist and run locally.

Important:

* Use **lucide-react** for icons (provide example import usage).
* Keep code in TypeScript.
* Use MCP `shadcn-ui` `get_component_demo` tool output for each component to demonstrate correct usage.
