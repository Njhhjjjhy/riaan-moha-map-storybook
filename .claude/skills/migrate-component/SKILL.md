---
name: migrate-component
description: Migrate components from the to_port/components folder into the Storybook design system. Use when the user asks to migrate, port, or convert a component from to_port/ into the Storybook. Handles converting Tailwind-based app components into design-token CSS components with Storybook stories.
---

# Migrate Component Skill

Migrate components from `to_port/components/` into the Storybook design system at `src/components/<Category>/`, strictly following the existing design patterns established by the Button component.

## When to Use

- User asks to "migrate", "port", or "convert" a component from `to_port/components/`
- User references a component name that exists in `to_port/components/`

## Migration Workflow

### Step 1: Identify the Source Component

1. Read the component from `to_port/components/<category>/<ComponentName>.tsx`
2. Read the matching reference from `../../reference/components/<category>/<ComponentName>.tsx` (read-only, DO NOT MODIFY)
3. Identify all props, state, dependencies, and sub-components
4. Note any imports from `@/lib/types`, `@/lib/constants`, `@/store/*`, `@/hooks/*`, `@/data/*`

### Step 2: Analyze Dependencies

Categorize the component's dependencies:

- **Types**: From `to_port/lib/types.ts` — copy needed type definitions into the component file or a shared types file in `src/`
- **Constants**: From `to_port/lib/constants.ts` — inline or copy needed constants
- **Store hooks** (`useMapStore`, `useChatStore`, `useLayerStore`, `useUIStore`): These are Zustand stores. For Storybook, replace store dependencies with component props so the component is fully controllable via Storybook controls
- **Custom hooks** (`useSendMessage`, etc.): Replace with props/callbacks
- **External packages** (`lucide-react`, `react-markdown`, etc.): Keep as-is, ensure they are installed
- **Internal component imports**: Check if the dependency has already been migrated; if not, migrate it first

### Step 3: Create the Component

Create `src/components/<Category>/<ComponentName>/` directory with these files.

**Source → Output folder mapping:**

| Source folder | Output folder |
|---|---|
| `to_port/components/ui/` | `src/components/UI/` |
| `to_port/components/chat/` | `src/components/Chat/` |
| `to_port/components/details/` | `src/components/Details/` |
| `to_port/components/layout/` | `src/components/Layout/` |
| `to_port/components/map/` | `src/components/Map/` |
| `to_port/components/map/layers/` | `src/components/Map/Layers/` |
| `to_port/components/overlays/` | `src/components/Overlays/` |
| `to_port/components/icons/` | `src/components/Icons/` |

#### `<ComponentName>.tsx` — The React Component

Follow the established pattern from `src/components/Button/Button.tsx`:

```tsx
'use client';

import React, { forwardRef } from 'react';
import './<ComponentName>.css';

// Export all type definitions
export interface <ComponentName>Props {
  // Convert ALL store-dependent state into explicit props
  // Keep the same prop names as the original where possible
  // Add JSDoc comments for each prop
}

// Use forwardRef where the component renders a single root DOM element
export const <ComponentName> = forwardRef<HTMLElement, <ComponentName>Props>(
  ({ ...props }, ref) => {
    // Component logic here
    // Use CSS class names (BEM-style) instead of Tailwind classes
    return (
      <div ref={ref} className="component-name ...">
        {/* ... */}
      </div>
    );
  }
);

<ComponentName>.displayName = '<ComponentName>';
```

**Key conversion rules:**
- Remove `'use client'` only if there is no client-side state/effects
- Replace ALL Tailwind utility classes with CSS classes using BEM naming
- Replace store hook calls with props
- Replace custom hook calls with callback props
- Keep `forwardRef` pattern for components that render a single interactive element
- Export the props interface

#### `<ComponentName>.css` — Component Styles

Convert Tailwind utilities to CSS custom properties following `src/components/Button/Button.css` patterns:

```css
/**
 * <ComponentName> Styles
 * Uses design tokens from global.css
 */

.component-name {
  /* Use design tokens from global.css */
  font-family: var(--font-family-body);
  color: var(--color-text-primary);
  border-radius: var(--radius-md);
  padding: var(--space-3);
  /* etc. */
}
```

**Tailwind → CSS token mapping reference:**

| Tailwind Class | CSS Token |
|---|---|
| `text-sm` | `font-size: var(--font-size-sm)` |
| `text-base` | `font-size: var(--font-size-base)` |
| `text-xs` | `font-size: var(--font-size-xs)` |
| `text-lg` | `font-size: var(--font-size-lg)` |
| `text-xl` | `font-size: var(--font-size-xl)` |
| `text-2xl` | `font-size: var(--font-size-2xl)` |
| `font-medium` | `font-weight: var(--font-weight-medium)` |
| `font-semibold` | `font-weight: var(--font-weight-semibold)` |
| `font-bold` | `font-weight: var(--font-weight-bold)` |
| `rounded-lg` | `border-radius: var(--radius-lg)` |
| `rounded-md` | `border-radius: var(--radius-md)` |
| `rounded-sm` | `border-radius: var(--radius-sm)` |
| `rounded-full` | `border-radius: var(--radius-full)` |
| `p-1` / `p-1.5` | `padding: var(--space-1)` |
| `p-2` | `padding: var(--space-2)` |
| `p-3` | `padding: var(--space-3)` |
| `p-4` | `padding: var(--space-4)` |
| `gap-1` | `gap: var(--space-1)` |
| `gap-2` | `gap: var(--space-2)` |
| `gap-3` | `gap: var(--space-3)` |
| `mb-2` / `mt-2` | `margin-bottom/top: var(--space-2)` |
| `shadow-sm` | `box-shadow: var(--shadow-sm)` |
| `shadow-md` | `box-shadow: var(--shadow-md)` |
| `shadow-lg` | `box-shadow: var(--shadow-lg)` |
| `transition-colors` | `transition: var(--transition-colors)` |
| `transition-opacity` | `transition: var(--transition-opacity)` |

**Color mapping (Tailwind → CSS tokens):**

| Tailwind | CSS Token |
|---|---|
| `text-white` | `color: var(--color-base-white)` |
| `text-black` / `text-gray-900` | `color: var(--color-text-primary)` |
| `text-gray-400` / `text-text-muted` | `color: var(--color-text-muted)` |
| `text-gray-600` / `text-text-secondary` | `color: var(--color-text-secondary)` |
| `bg-bg-tertiary` | `background-color: var(--color-bg-tertiary)` |
| `bg-bg-secondary` | `background-color: var(--color-bg-secondary)` |
| `border-border-primary` | `border-color: var(--color-border-default)` |
| `text-moha-gold` / `text-amber-400` | `color: var(--color-amber-400)` |
| `bg-moha-gold` | `background-color: var(--color-brand-amber)` |
| `text-green-500` | `color: var(--color-green-500)` |
| `text-red-500` | `color: var(--color-interaction-error)` |
| `text-blue-400` | `color: var(--color-blue-400)` |

#### `<ComponentName>.stories.tsx` — Storybook Story

Follow the established pattern from `src/components/Button/Button.stories.tsx`:

```tsx
import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { <ComponentName>, type <ComponentName>Props } from './<ComponentName>';

/* ==================== Types ==================== */

type PlaygroundProps = <ComponentName>Props & {
  // Add any extra Storybook-only control props here
};

/* ==================== Meta ==================== */

const meta: Meta<PlaygroundProps> = {
  title: 'Components/<Category>/<ComponentName>',
  component: <ComponentName>,
  parameters: {
    layout: 'centered', // or 'padded' for larger components
    docs: {
      description: {
        component: '<Description of the component>',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    // Define controls for each prop
  },
  args: {
    // Default values
  },
};

export default meta;
type Story = StoryObj<PlaygroundProps>;

/* ==================== Stories ==================== */

/**
 * The default playground for the <ComponentName> component.
 * Use the controls below to explore different configurations.
 */
export const Playground: Story = {
  render: ({ ...args }) => {
    return <<ComponentName> {...args} />;
  },
};
```

**Story `title` category mapping:**

| Source folder | Story title prefix |
|---|---|
| `to_port/components/ui/` | `Components/UI/` |
| `to_port/components/chat/` | `Components/Chat/` |
| `to_port/components/details/` | `Components/Details/` |
| `to_port/components/layout/` | `Components/Layout/` |
| `to_port/components/map/` | `Components/Map/` |
| `to_port/components/map/layers/` | `Components/Map/Layers/` |
| `to_port/components/overlays/` | `Components/Overlays/` |
| `to_port/components/icons/` | `Components/Icons/` |

#### `index.ts` — Barrel Export

```ts
export * from './<ComponentName>';
```

### Step 4: Update Barrel Exports

1. Create or update the category barrel export at `src/components/<Category>/index.ts`:

```ts
export * from './<ComponentName>';
```

2. Add the category to `src/components/index.ts` if not already present:

```ts
export * from './<Category>';
```

### Step 5: Verify

1. Confirm all files are created:
   - `src/components/<Category>/<ComponentName>/<ComponentName>.tsx`
   - `src/components/<Category>/<ComponentName>/<ComponentName>.css`
   - `src/components/<Category>/<ComponentName>/<ComponentName>.stories.tsx`
   - `src/components/<Category>/<ComponentName>/index.ts`
   - `src/components/<Category>/index.ts` (category barrel export)
2. Confirm no Tailwind utility classes remain in the TSX file (all converted to CSS classes)
3. Confirm all CSS uses design tokens from `global.css` (no hardcoded colors/sizes except where tokens don't exist)
4. Confirm no store imports (`@/store/*`) remain — all replaced with props
5. Confirm no path alias imports (`@/lib/*`, `@/hooks/*`, `@/data/*`) remain — all resolved
6. Confirm the story renders correctly in the `Components` section of Storybook
7. Run `npx storybook build` or check the dev server to verify no build errors

## Important Rules

- **DO NOT MODIFY** anything in `reference/` or `design-guidelines/` folders
- **DO NOT MODIFY** files in `to_port/` — only read from them
- **ALL styling must use CSS custom properties** from `src/styles/global.css` — no Tailwind, no hardcoded values (unless a token doesn't exist for that value)
- **Use BEM-style CSS class naming**: `.component-name`, `.component-name__element`, `.component-name--modifier`
- **Store state must become props** to enable Storybook controls
- **Every migrated component needs a Playground story** at minimum
- If the component has multiple distinct states or variants, add additional named story exports (e.g., `WithTrend`, `WithProgress`, `Expanded`, `Loading`)
- If the component depends on another component that hasn't been migrated yet, migrate the dependency first
- Check if any required npm packages need to be installed (e.g., `lucide-react`)
