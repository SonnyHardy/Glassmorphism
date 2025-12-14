# Testing Guide

This document explains how to test the Glassmorphism Design System components.

## Unit Testing with Jest + React Testing Library

### Setup

Install the required testing dependencies:

```bash
npm install --save-dev jest @testing-library/react @testing-library/jest-dom @testing-library/user-event jest-environment-jsdom @types/jest
```

### Jest Configuration

Create a `jest.config.js` file:

```javascript
export default {
  preset: 'ts-jest',
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/src/__tests__/setup.ts'],
  moduleNameMapper: {
    '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
  },
  transform: {
    '^.+\\.tsx?$': ['ts-jest', {
      tsconfig: {
        jsx: 'react',
      },
    }],
  },
};
```

### Test Setup File

Create `src/__tests__/setup.ts`:

```typescript
import '@testing-library/jest-dom';
```

### Running Tests

Add test scripts to your `package.json`:

```json
{
  "scripts": {
    "test": "jest",
    "test:watch": "jest --watch",
    "test:coverage": "jest --coverage"
  }
}
```

Run tests:

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

## Visual Testing with Playwright

Visual testing helps catch visual regressions and ensures components render correctly across browsers.

### Setup Playwright

Install Playwright:

```bash
npm install --save-dev @playwright/test
npx playwright install
```

### Playwright Configuration

Create `playwright.config.ts`:

```typescript
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    baseURL: 'http://localhost:5173',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:5173',
    reuseExistingServer: !process.env.CI,
  },
});
```

### Example Visual Tests

Create `e2e/signin.spec.ts`:

```typescript
import { test, expect } from '@playwright/test';

test.describe('SignIn Page Visual Tests', () => {
  test('renders sign in page correctly', async ({ page }) => {
    await page.goto('/');

    // Wait for page to be fully loaded
    await page.waitForLoadState('networkidle');

    // Take screenshot of the entire page
    await expect(page).toHaveScreenshot('signin-page.png');
  });

  test('shows error state correctly', async ({ page }) => {
    await page.goto('/');

    // Submit form without filling fields
    await page.click('button:has-text("Sign In")');

    // Wait for error messages
    await page.waitForSelector('text=Email is required');

    // Take screenshot of error state
    await expect(page).toHaveScreenshot('signin-page-errors.png');
  });

  test('shows loading state correctly', async ({ page }) => {
    await page.goto('/');

    // Fill form
    await page.fill('input[type="email"]', 'demo@example.com');
    await page.fill('input[type="password"]', 'password');

    // Click submit and immediately take screenshot
    await page.click('button:has-text("Sign In")');
    await page.waitForSelector('text=Loading...');

    await expect(page).toHaveScreenshot('signin-page-loading.png');
  });

  test('mobile view renders correctly', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');

    await page.waitForLoadState('networkidle');
    await expect(page).toHaveScreenshot('signin-page-mobile.png');
  });
});
```

### Component Visual Tests

Create `e2e/components.spec.ts`:

```typescript
import { test, expect } from '@playwright/test';

test.describe('Component Visual Tests', () => {
  test.beforeEach(async ({ page }) => {
    // You'll need to create a components showcase page
    await page.goto('/components');
  });

  test('Button variants render correctly', async ({ page }) => {
    await expect(page.locator('[data-testid="button-variants"]')).toHaveScreenshot(
      'button-variants.png'
    );
  });

  test('Input states render correctly', async ({ page }) => {
    await expect(page.locator('[data-testid="input-states"]')).toHaveScreenshot(
      'input-states.png'
    );
  });

  test('Modal renders correctly', async ({ page }) => {
    await page.click('button:has-text("Open Modal")');
    await page.waitForSelector('role=dialog');

    await expect(page).toHaveScreenshot('modal-open.png');
  });

  test('Toast notification renders correctly', async ({ page }) => {
    await page.click('button:has-text("Show Toast")');
    await page.waitForSelector('role=alert');

    await expect(page).toHaveScreenshot('toast-notification.png');
  });
});
```

### Running Visual Tests

Add scripts to `package.json`:

```json
{
  "scripts": {
    "test:e2e": "playwright test",
    "test:e2e:ui": "playwright test --ui",
    "test:e2e:debug": "playwright test --debug"
  }
}
```

Run visual tests:

```bash
# Run all visual tests
npm run test:e2e

# Run with UI mode
npm run test:e2e:ui

# Run in debug mode
npm run test:e2e:debug
```

### Updating Visual Snapshots

When you intentionally change component styles:

```bash
# Update all snapshots
npx playwright test --update-snapshots

# Update specific test snapshots
npx playwright test signin.spec.ts --update-snapshots
```

## Best Practices

### Unit Testing

1. **Test behavior, not implementation**: Focus on what users see and interact with
2. **Use semantic queries**: Prefer `getByRole`, `getByLabelText` over `getByTestId`
3. **Test accessibility**: Ensure components work with keyboard and screen readers
4. **Mock external dependencies**: Keep tests fast and isolated

### Visual Testing

1. **Wait for animations**: Use `waitForLoadState('networkidle')` before screenshots
2. **Test responsive design**: Include tests for different viewport sizes
3. **Test interactive states**: Hover, focus, active states
4. **Organize snapshots**: Use descriptive names and organize by component/page

## CI/CD Integration

### GitHub Actions Example

Create `.github/workflows/test.yml`:

```yaml
name: Tests

on: [push, pull_request]

jobs:
  unit-tests:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
      - run: npm ci
      - run: npm test

  visual-tests:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
      - run: npm ci
      - run: npx playwright install --with-deps
      - run: npm run test:e2e
      - uses: actions/upload-artifact@v4
        if: always()
        with:
          name: playwright-report
          path: playwright-report/
```

## Debugging Tips

### Jest

- Use `screen.debug()` to print current DOM
- Use `screen.logTestingPlaygroundURL()` to get query suggestions
- Run single test: `npm test -- Button.test.tsx`

### Playwright

- Use `--debug` flag to step through tests
- Use `--ui` flag for interactive debugging
- Use `page.pause()` to add breakpoints in tests
