# Moha Map Design System

This is a Storybook-based design system for the Moha Map application. It provides design tokens, components, and documentation for building consistent, accessible desktop interfaces.

## Project Overview

- **Framework**: React with TypeScript
- **Documentation**: Storybook 10.x
- **Styling**: CSS Custom Properties (design tokens)
- **Target**: Desktop-first, light mode only
- **Accessibility**: WCAG 2.1 AA compliant

### Commands

```bash
npm run storybook        # Start dev server on port 6006
npm run build-storybook  # Build for production
```

### Project Structure

```
stories/
  Foundations/     # Design tokens documentation (Color, Typography, Spacing, etc.)
  Guidelines/      # Design principles and accessibility
  Components/      # UI component stories
src/
  tokens/          # TypeScript design token exports
  styles/          # Global CSS with custom properties
.storybook/        # Storybook configuration
```

---

## Design Principles

### Core Principles

| Principle | Description |
|-----------|-------------|
| **Clarity** | Information presented clearly without ambiguity |
| **Consistency** | Familiar patterns and behaviors throughout |
| **Accessibility** | WCAG 2.1 AA standards, designed for everyone |
| **Desktop-first** | Optimized for larger screens and precise pointer input |

### Visual Hierarchy

1. **Size establishes importance** - Larger elements are more important
2. **Color draws attention** - Brand amber for primary actions
3. **Space creates groups** - Tight spacing = related, loose = separate

### Content Guidelines

| Do | Don't |
|----|-------|
| Use clear, concise language | Use jargon or technical terms |
| Write in active voice | Use passive constructions |
| Be specific and actionable | Be vague or abstract |
| Use sentence case for UI text | USE ALL CAPS (except abbreviations) |

**Labels and Actions:**
- Good: "Save changes", "Delete property", "Show on map", "3 items selected"
- Avoid: "Submit", "OK", "Click here", "Items: 3"

### Decision Framework

When making design decisions, ask:

1. **Is it clear?** Can users understand it immediately?
2. **Is it consistent?** Does it match existing patterns?
3. **Is it accessible?** Can everyone use it?
4. **Is it necessary?** Does it serve a clear purpose?
5. **Is it simple?** Is there a simpler solution?

### When to Break Rules

**Good reasons:**
- Improving accessibility
- Solving a unique problem
- User research indicates need
- Technical constraints require it

**Bad reasons:**
- Personal preference
- "It looks cool"
- Following trends blindly
- Not knowing the rule exists

---

## Color System

### Brand Colors

| Name | Hex | Usage |
|------|-----|-------|
| **Amber** | `#FBB931` | Primary brand color |
| **Orange** | `#FF9424` | Minimal use only |

### Interaction Colors

| State | Hex | CSS Variable |
|-------|-----|--------------|
| **Error** | `#D03131` | `--color-interaction-error` |
| **Success** | `#19B64E` | `--color-interaction-success` |
| **Disabled** | `#8E8F8F` | `--color-interaction-disabled` |
| **Hyperlink** | `#1282C0` | `--color-interaction-hyperlink` |

### Base Colors

| Name | Hex | CSS Variable |
|------|-----|--------------|
| **Black** | `#1E1F20` | `--color-base-black` |
| **White** | `#FEFEFE` | `--color-base-white` |
| **Background** | `#F9F9F9` | `--color-base-background` |

### Color Scales (50-950)

Each scale provides 11 shades from lightest (50) to darkest (950).

**Neutral Scale** (text, borders, backgrounds):
| 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 950 |
|----|-----|-----|-----|-----|-----|-----|-----|-----|-----|-----|
| #FFFFFF | #EDEEF1 | #D8DBDF | #B6BAC3 | #8E95A2 | #6B7280 | #5B616E | #4A4E5A | #40444C | #383A42 | #25272C |

**Amber Scale** (primary brand):
| 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 950 |
|----|-----|-----|-----|-----|-----|-----|-----|-----|-----|-----|
| #FFFBEC | #FEF2C9 | #FCE590 | #FBD259 | #FBB931 | #FFB111 | #F5A500 | #E79B00 | #D79000 | #BB7D00 | #A36D00 |

**Green Scale** (success states):
| 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 950 |
|----|-----|-----|-----|-----|-----|-----|-----|-----|-----|-----|
| #F0FDF4 | #DDFCE8 | #BDF6D1 | #8EE5AD | #52DC83 | #19B64E | #12A443 | #12953E | #0F7D34 | #0C6C2D | #0A5925 |

**Blue Scale** (data visualization, interactive):
| 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 950 |
|----|-----|-----|-----|-----|-----|-----|-----|-----|-----|-----|
| #EFF6FF | #DBEAFE | #BFDBFE | #93C5FD | #60A5FA | #3B82F6 | #2563EB | #1D4ED8 | #1E40AF | #1E3A8A | #172554 |

**Orange Scale** (use sparingly):
| 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 950 |
|----|-----|-----|-----|-----|-----|-----|-----|-----|-----|-----|
| #FFF7EE | #FFEDD6 | #FDD6AD | #FBB979 | #FF9424 | #FF8505 | #EF7A00 | #E37400 | #CF6A00 | #B95F00 | #A05200 |

> **Note:** Orange is available but should be used sparingly. Prefer Amber for brand elements.

### CSS Usage

```css
/* Brand */
var(--color-brand-amber)
var(--color-brand-orange)

/* Interaction */
var(--color-interaction-error)
var(--color-interaction-success)
var(--color-interaction-disabled)
var(--color-interaction-hyperlink)

/* Scales */
var(--color-neutral-500)
var(--color-amber-400)
var(--color-green-500)
var(--color-blue-500)

/* Semantic */
var(--color-text-primary)
var(--color-text-secondary)
var(--color-bg-primary)
var(--color-border-default)
```

### TypeScript Usage

```tsx
import { colors, amber, neutral, blue, green } from '../src/tokens';

colors.brand.amber        // '#FBB931'
colors.neutral[500]       // '#6B7280'
colors.semantic.textPrimary  // '#1E1F20'
```

---

## Typography System

### Font Families

| Font | Usage | CSS Variable |
|------|-------|--------------|
| **Rem** | Headlines, labels, menu items, CTAs | `--font-family-heading` |
| **Noto Sans JP** | Body text, paragraphs, descriptions | `--font-family-body` |

### Type Scale

Base size: **18px** | Scale ratio: **1.250** (Major Third)

| Token | Rem | Pixels | Usage |
|-------|-----|--------|-------|
| `xs` | 0.64rem | 11.52px | Metadata, timestamps |
| `sm` | 0.8rem | 14.4px | Secondary info, captions |
| `base` | 1rem | 18px | Default body text |
| `lg` | 1.25rem | 22.5px | Large text, lead paragraphs |
| `xl` | 1.56rem | 28.1px | H4 headlines |
| `2xl` | 1.95rem | 35.2px | H2 headlines |
| `3xl` | 2.44rem | 43.9px | H1 headlines |
| `4xl` | 3.05rem | 54.9px | Display text |

### Headlines (Rem font, 125% line-height)

| Level | Size | Weight |
|-------|------|--------|
| H1 | 2.44rem (43.95px) | 600 |
| H2 | 1.95rem (35.16px) | 600 |
| H3 | 1.56rem (28.13px) | 600 |
| H4 | 1.25rem (22.5px) | 600 |
| H5 | 1rem (18px) | 600 |

**Fluid Typography Clamp Values:**
| Level | Clamp Value |
|-------|-------------|
| H1 | `clamp(2.2rem, 4vw, 2.44rem)` |
| H2 | `clamp(1.8rem, 3.5vw, 1.95rem)` |
| H3 | `clamp(1.4rem, 3vw, 1.56rem)` |
| H4 | `clamp(1.15rem, 2.5vw, 1.25rem)` |
| H5 | `clamp(0.95rem, 2vw, 1rem)` |

### Body Text (Noto Sans JP, 150% line-height)

| Size | Rem | Usage |
|------|-----|-------|
| Large | 1.25rem | Lead paragraphs |
| Medium | 1rem | Default content |
| Small | 0.8rem | Secondary info |
| XS | 0.64rem | Fine print |

### Labels (Rem font, 125% line-height)

Used for form labels, buttons, and UI elements.

| Size | Rem | Pixels | Weight |
|------|-----|--------|--------|
| Large | 1rem | 18px | 500 |
| Medium | 0.8rem | 14.4px | 500 |
| Small | 0.64rem | 11.52px | 500 |

### Font Weights

- **Regular**: 400
- **Medium**: 500
- **Semibold**: 600
- **Bold**: 700

### Line Heights

| Token | Value | Usage |
|-------|-------|-------|
| `tight` | 125% | Headlines, labels |
| `normal` | 150% | Body text |
| `relaxed` | 175% | Long-form content |

### Text Alignment

> **STRICT RULE: All text must be left-aligned.** No exceptions for UI text.

| Context | Alignment | Notes |
|---------|-----------|-------|
| Headlines | Left | Establishes clear visual hierarchy |
| Body text | Left | Optimizes reading flow |
| Labels | Left | Creates predictable form layouts |
| Lists | Left | Maintains scannable structure |
| Buttons/Pills | Left | Text inside buttons is left-aligned |
| **Chatbot messages** | **Left** | Bubble position may vary, but text inside is always left-aligned |

**Why left-align?**
- Natural reading flow for Western languages
- Faster scanning with predictable left edge
- Better accessibility for screen readers
- Reduced cognitive load

**Never center-align:**
- Headlines or titles
- Body text or descriptions
- Button/pill text
- Form labels
- List items

### Capitalization Rules

- **Sentence case**: All UI text (headlines, labels, menus, errors)
- **Title Case**: CTAs only (buttons like "Get Started", "Learn More")

**Why sentence case?**
- Easier to read — follows natural reading patterns
- Less cognitive load — Title Case requires parsing each word
- More conversational — creates a friendly, approachable tone
- Consistent — one rule for almost everything

### CSS Usage

```css
/* Font Families */
var(--font-family-heading)   /* Rem */
var(--font-family-body)      /* Noto Sans JP */
var(--font-family-mono)      /* Monospace */

/* Font Sizes */
var(--font-size-xs)          /* 11.52px */
var(--font-size-sm)          /* 14.4px */
var(--font-size-base)        /* 18px */
var(--font-size-lg)          /* 22.5px */
var(--font-size-xl)          /* 28.13px */
var(--font-size-2xl)         /* 35.16px */
var(--font-size-3xl)         /* 43.95px */
var(--font-size-4xl)         /* 54.93px */

/* Font Weights */
var(--font-weight-regular)   /* 400 */
var(--font-weight-medium)    /* 500 */
var(--font-weight-semibold)  /* 600 */
var(--font-weight-bold)      /* 700 */

/* Line Heights */
var(--line-height-tight)     /* 125% */
var(--line-height-normal)    /* 150% */
var(--line-height-relaxed)   /* 175% */
```

### TypeScript Usage

```tsx
import { typography, headline, body, label } from '../src/tokens';

// Access typography presets
headline.h1.fontSize      // '43.95px'
headline.h1.fontFamily    // '"Rem", system-ui, sans-serif'
body.md.lineHeight        // '150%'
label.lg.fontWeight       // 500
```

---

## Spacing System

Desktop-optimized with **8px base** and **4px fine-tuning** increments.

### Spacing Scale

| Token | Value | Usage |
|-------|-------|-------|
| `space-0` | 0px | Zero |
| `space-1` | 8px | Base minimum |
| `space-2` | 12px | Small gaps |
| `space-3` | 16px | Default component padding |
| `space-4` | 20px | Medium spacing |
| `space-5` | 24px | Standard section padding |
| `space-6` | 32px | Large section spacing |
| `space-7` | 40px | Extra large |
| `space-8` | 48px | Major section breaks |
| `space-10` | 64px | Page-level spacing |
| `space-12` | 80px | Maximum spacing |
| `space-16` | 128px | Maximum |

### Semantic Spacing Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `xxs` | 8px | Minimum meaningful spacing |
| `xs` | 12px | Small gaps between related items |
| `s` | 16px | Default component padding |
| `md` | 20px | Medium spacing |
| `l` | 24px | Standard section padding |
| `xl` | 32px | Large section spacing |
| `xxl` | 40px | Extra large spacing |
| `3xl` | 48px | Major section breaks |
| `4xl` | 64px | Page-level spacing |
| `5xl` | 80px | Maximum spacing |

### Component Spacing Patterns

**Button Padding:**
- SM: 8px 16px
- MD: 16px 24px
- LG: 24px 32px

**Card Padding:**
- Small: 16px
- Medium: 24px
- Large: 32px

### Pill/Chip Button Specifications

Used for suggestion prompts, tags, and selectable options.

| Property | Value | Token |
|----------|-------|-------|
| Border radius | 8px | - |
| Min height | 44px | WCAG touch target |
| Padding | 8px 16px | `--space-1` `--spacing-s` |
| Font family | Noto Sans JP | `--font-family-body` |
| Font size | 14.4px | `--font-size-sm` |
| Font weight | 400 | `--font-weight-regular` |
| Line height | 150% | `--line-height-normal` |
| Text color | Neutral 800 | `--color-neutral-800` |
| Background | Amber 50 | `--color-amber-50` |
| Border | 1px solid Amber 300 | `--color-amber-300` |
| Text alignment | **Left** | STRICT |

**States:**
- Hover: `--color-amber-100` bg, `--color-amber-400` border
- Active: `--color-amber-200` bg
- Focus: `--focus-ring-default`

### CSS Usage

```css
/* Raw spacing values */
var(--space-0)     /* 0px */
var(--space-1)     /* 8px - base minimum */
var(--space-2)     /* 12px */
var(--space-3)     /* 16px */
var(--space-4)     /* 20px */
var(--space-5)     /* 24px */
var(--space-6)     /* 32px - section level */
var(--space-7)     /* 40px */
var(--space-8)     /* 48px */
var(--space-10)    /* 64px */
var(--space-12)    /* 80px */
var(--space-16)    /* 128px */

/* Semantic tokens */
var(--spacing-xxs)   /* 8px */
var(--spacing-xs)    /* 12px */
var(--spacing-s)     /* 16px */
var(--spacing-md)    /* 20px */
var(--spacing-l)     /* 24px */
var(--spacing-xl)    /* 32px */
var(--spacing-xxl)   /* 40px */
var(--spacing-3xl)   /* 48px */
var(--spacing-4xl)   /* 64px */
var(--spacing-5xl)   /* 80px */
```

### TypeScript Usage

```tsx
import { space, spacing, componentSpacing } from '../src/tokens';

// Raw values
space[1]                     // '8px' - base minimum
space[2]                     // '12px'
space[3]                     // '16px'
space[5]                     // '24px'
space[6]                     // '32px'

// Semantic tokens
spacing.xxs                  // '8px'
spacing.s                    // '16px'
spacing.xl                   // '32px'

// Component-specific
componentSpacing.cardPaddingMd    // '24px'
componentSpacing.buttonPaddingLg  // '16px 24px'
```

### Spacing Best Practices

**Do:**
- Use semantic tokens for consistency
- Maintain consistent vertical rhythm
- Group related items with tighter spacing
- Use larger spacing between sections

**Don't:**
- Use arbitrary pixel values
- Mix different spacing scales
- Overcrowd elements without breathing room
- Use the same spacing everywhere

---

## Shadows & Elevation

Professional shadows optimized for desktop displays.

### Elevation Scale

| Token | Value | Usage |
|-------|-------|-------|
| `none` | none | Flat elements |
| `xs` | `0 1px 2px 0 rgba(30,31,32,0.1)` | Cards at rest, subtle lift |
| `sm` | `0 1px 3px, 0 1px 2px -1px` | Hover states, dropdowns |
| `md` | `0 4px 6px -1px, 0 2px 4px -2px` | Active cards, floating |
| `lg` | `0 10px 15px -3px, 0 4px 6px -4px` | Modals, popovers |
| `xl` | `0 20px 25px -5px, 0 8px 10px -6px` | Dialogs, overlays |
| `2xl` | `0 25px 50px -12px` | Critical overlays |

### Elevation Guidelines

| Level | Use Case | Components |
|-------|----------|------------|
| 0 | Flat, inline | Text, dividers |
| 1 (xs) | Resting cards | Cards, tiles |
| 2 (sm) | Hover states | Hovered cards, dropdowns |
| 3 (md) | Floating | Tooltips, popovers |
| 4 (lg) | Raised | Modals, sheets |
| 5 (xl-2xl) | Overlay | Dialogs, critical modals |

### Focus Rings

| Type | Color | Hex |
|------|-------|-----|
| Default | Blue | `#3B82F6` |
| Error | Red | `#D03131` |
| Success | Green | `#19B64E` |

Focus ring spec: 2px offset (white gap) + 4px colored ring

```css
box-shadow: 0 0 0 2px var(--color-base-white),
            0 0 0 4px var(--color-blue-500);
```

### Inner Shadows

- **Inner SM**: `inset 0 1px 2px 0 rgba(0, 0, 0, 0.05)` - Subtle inset
- **Inner MD**: `inset 0 2px 4px 0 rgba(0, 0, 0, 0.1)` - Medium inset

### Colored Shadows (for emphasis)

| Color | Usage |
|-------|-------|
| Amber | `0 4px 14px 0 rgba(251, 185, 49, 0.25)` - Brand glow |
| Blue | `0 4px 14px 0 rgba(59, 130, 246, 0.25)` - Interactive |
| Green | `0 4px 14px 0 rgba(25, 182, 78, 0.25)` - Success |
| Red | `0 4px 14px 0 rgba(208, 49, 49, 0.25)` - Error |

### CSS Usage

```css
/* Elevation shadows */
var(--shadow-xs)
var(--shadow-sm)
var(--shadow-md)
var(--shadow-lg)
var(--shadow-xl)
var(--shadow-2xl)

/* Focus rings */
var(--focus-ring-default)
var(--focus-ring-error)
var(--focus-ring-success)
```

### TypeScript Usage

```tsx
import { shadows, shadow, focusRing, coloredShadow } from '../src/tokens';

// Elevation shadows
shadow.md      // '0 4px 6px -1px rgba(30, 31, 32, 0.15)...'
shadow.lg      // '0 10px 15px -3px...'

// Focus rings
focusRing.default    // '0 0 0 2px #FEFEFE, 0 0 0 4px #3B82F6'

// Colored shadows
coloredShadow.amber  // '0 4px 14px 0 rgba(251, 185, 49, 0.25)'
```

---

## Motion & Animation

Motion prioritizes purpose, performance, and accessibility.

### Motion Principles

| Principle | Description |
|-----------|-------------|
| **Purposeful** | Every animation should have a reason—guide attention, provide feedback, or show relationships |
| **Quick** | Animations should feel responsive. Most UI transitions should be under 300ms |
| **Natural** | Use easing curves that mimic real-world physics. Avoid linear animations for most UI |
| **Accessible** | Respect prefers-reduced-motion. Provide instant alternatives for users who need them |

### Duration Scale

| Token | Value | Usage |
|-------|-------|-------|
| `instant` | 0ms | No animation |
| `fastest` | 75ms | Micro interactions |
| `fast` | 150ms | Quick transitions |
| `normal` | 200ms | Standard transitions |
| `slow` | 300ms | Deliberate transitions |
| `slower` | 500ms | Complex animations |
| `slowest` | 700ms | Dramatic animations |

### Easing Curves

| Token | Value | Usage |
|-------|-------|-------|
| `linear` | `linear` | Progress bars, continuous |
| `in` | `cubic-bezier(0.4, 0, 1, 1)` | Elements exiting |
| `out` | `cubic-bezier(0, 0, 0.2, 1)` | Elements entering |
| `in-out` | `cubic-bezier(0.4, 0, 0.2, 1)` | Start and end on screen |
| `bounce` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | Playful, attention-grabbing |
| `emphasized` | `cubic-bezier(0.2, 0, 0, 1)` | Important state changes |

### Transition Presets

| Preset | Description | Spec |
|--------|-------------|------|
| `transition-colors` | Color/opacity changes | 150ms |
| `transition-hover` | Standard hover | all @ 150ms ease-out |
| `transition-transform` | Scale, translate, rotate | 200ms ease-out |
| `transition-modal` | Modal appearance | 300ms emphasized |

### Animation Keyframes

| Animation | Duration | Easing | Use Case |
|-----------|----------|--------|----------|
| `fadeIn` | 200ms | ease-out | Content appearing |
| `fadeOut` | 200ms | ease-in | Content disappearing |
| `slideInUp` | 300ms | emphasized | Panels, sheets |
| `slideInDown` | 300ms | emphasized | Dropdowns, menus |
| `slideInLeft` | 300ms | emphasized | Side panels |
| `slideInRight` | 300ms | emphasized | Side panels |
| `scaleIn` | 300ms | bounce | Modals, popovers |
| `scaleOut` | 200ms | ease-in | Closing modals |
| `pulse` | 2s | ease-in-out | Loading states |
| `spin` | 1s | linear | Spinners |

### Keyframe Definitions

```css
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes fadeOut {
  from { opacity: 1; }
  to { opacity: 0; }
}

@keyframes slideInUp {
  from { transform: translateY(16px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}

@keyframes slideInDown {
  from { transform: translateY(-16px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}

@keyframes slideInLeft {
  from { transform: translateX(-16px); opacity: 0; }
  to { transform: translateX(0); opacity: 1; }
}

@keyframes slideInRight {
  from { transform: translateX(16px); opacity: 0; }
  to { transform: translateX(0); opacity: 1; }
}

@keyframes scaleIn {
  from { transform: scale(0.95); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}

@keyframes scaleOut {
  from { transform: scale(1); opacity: 1; }
  to { transform: scale(0.95); opacity: 0; }
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
```

### Animation Usage Examples

```css
.modal {
  animation: scaleIn 300ms cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
}

.dropdown {
  animation: slideInDown 200ms var(--ease-emphasized) forwards;
}

.loading-skeleton {
  animation: pulse 2s var(--ease-in-out) infinite;
}
```

### Animation Best Practices

**Do:**
- Use animations sparingly and purposefully
- Match animation direction to content flow
- Use fadeIn for simple reveals
- Use scaleIn with bounce for emphasis
- Always support reduced motion

**Don't:**
- Animate everything that moves
- Use long animations for quick interactions
- Chain multiple animations unnecessarily
- Block user interaction during animation
- Ignore accessibility preferences

### CSS Variables

```css
var(--duration-fast)        /* 150ms */
var(--duration-normal)      /* 200ms */
var(--ease-out)             /* cubic-bezier(0, 0, 0.2, 1) */
var(--ease-emphasized)      /* cubic-bezier(0.2, 0, 0, 1) */
var(--transition-hover)     /* all 150ms ease-out */
```

### TypeScript Usage

```tsx
import { animation, keyframes } from '../src/tokens';

// Animation presets
animation.fadeIn       // 'fadeIn 200ms ease-out forwards'
animation.fadeOut      // 'fadeOut 200ms ease-in forwards'
animation.slideInUp    // 'slideInUp 300ms emphasized forwards'
animation.slideInDown  // 'slideInDown 300ms emphasized forwards'
animation.slideInLeft  // 'slideInLeft 300ms emphasized forwards'
animation.slideInRight // 'slideInRight 300ms emphasized forwards'
animation.scaleIn      // 'scaleIn 300ms bounce forwards'
animation.scaleOut     // 'scaleOut 200ms ease-in forwards'
animation.pulse        // 'pulse 2s ease-in-out infinite'
animation.spin         // 'spin 1s linear infinite'

// Access keyframe definitions
keyframes.fadeIn       // { from: { opacity: 0 }, to: { opacity: 1 } }
keyframes.slideInUp    // { from: { transform: 'translateY(16px)', opacity: 0 }, to: { transform: 'translateY(0)', opacity: 1 } }
keyframes.scaleIn      // { from: { transform: 'scale(0.95)', opacity: 0 }, to: { transform: 'scale(1)', opacity: 1 } }
```

### Reduced Motion Support

Always include reduced motion support:

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## Interaction Patterns

### Interactive States

| State | Description | Visual Treatment |
|-------|-------------|------------------|
| **Default** | Resting state | Base colors, no effects |
| **Hover** | Pointer over | Slightly darker/lighter, subtle shadow |
| **Active/Pressed** | Being clicked | Darker color, inset shadow |
| **Focus** | Keyboard focus | Focus ring (2px offset, brand color) |
| **Disabled** | Cannot interact | Muted colors, reduced opacity, `cursor: not-allowed` |
| **Loading** | Processing | Spinner or pulse animation |

### Focus Ring CSS

```css
:focus-visible {
  outline: none;
  box-shadow: 0 0 0 2px var(--color-base-white),
              0 0 0 4px var(--color-blue-500);
}

.input-error:focus-visible {
  box-shadow: 0 0 0 2px var(--color-base-white),
              0 0 0 4px var(--color-interaction-error);
}
```

### Cursor States

| Cursor | Usage |
|--------|-------|
| `pointer` | Clickable elements |
| `text` | Editable text |
| `not-allowed` | Disabled elements |
| `grab` | Draggable elements |

### Click/Tap Targets

| Size | Usage |
|------|-------|
| 32px | Minimum |
| 44px | Recommended (WCAG) |
| 48px | Comfortable |

### Loading States

- **Spinner**: Rotating circle for indeterminate loading
- **Skeleton**: Pulsing placeholder for content loading
- **Progress**: Determinate progress bar

### Feedback Patterns

**Success feedback:** Green left border, checkmark icon, clear message
**Error feedback:** Red left border, X icon, actionable message

### Interaction Colors

| Color | Hex | Use Case |
|-------|-----|----------|
| **Error** | `#D03131` | Destructive actions, validation errors |
| **Success** | `#19B64E` | Confirmations, positive outcomes |
| **Disabled** | `#8E8F8F` | Inactive/unavailable elements |
| **Hyperlink** | `#1282C0` | Text links, navigation |

### Interaction Best Practices

**Do:**
- Provide visible focus states
- Use consistent state colors
- Give immediate feedback on actions
- Make targets at least 44x44px
- Show loading states for async actions

**Don't:**
- Remove focus outlines without replacement
- Use color alone to convey state
- Leave users uncertain about action results
- Create tiny click targets
- Block interactions during loading

---

## Accessibility

### Quick Reference

| Requirement | Value |
|-------------|-------|
| Normal text contrast | 4.5:1 minimum |
| Large text contrast | 3:1 minimum |
| UI component contrast | 3:1 minimum |
| Touch target size | 44px minimum |
| WCAG level | AA |

### Color Contrast

Text contrast requirements:
- Normal text (under 18px): 4.5:1
- Large text (18px bold or 24px+): 3:1
- UI components: 3:1

**Verified contrast ratios:**
| Combination | Ratio | Status |
|-------------|-------|--------|
| Black on White | 17.7:1 | Passes |
| Neutral-600 on White | 5.7:1 | Passes |
| Black on Amber-400 | 9.1:1 | Passes |

**Never rely on color alone** - always provide additional visual cues (icons, text, patterns).

### Keyboard Navigation

All interactive elements must be keyboard accessible:

| Key | Action |
|-----|--------|
| `Tab` | Move to next focusable element |
| `Shift + Tab` | Move to previous element |
| `Enter` / `Space` | Activate buttons, links |
| `Escape` | Close modals, dismiss dropdowns |
| `Arrow keys` | Navigate within components |

### Screen Reader Support

**Use semantic HTML:**
```html
<!-- Good -->
<button>Save</button>
<nav>...</nav>
<main>...</main>
<h1>Page Title</h1>

<!-- Avoid -->
<div onclick="...">Save</div>
<div class="nav">...</div>
```

**ARIA labels for icon buttons:**
```html
<button aria-label="Close dialog">
  <CloseIcon />
</button>
```

**Live regions for dynamic content:**
```html
<div role="status" aria-live="polite">
  Property saved successfully
</div>

<div role="alert" aria-live="assertive">
  Unable to save. Please try again.
</div>
```

### Form Accessibility

- Every input must have an associated label
- Required fields marked with asterisk and `aria-required`
- Error messages linked with `aria-describedby`
- Invalid fields marked with `aria-invalid="true"`

### Safe Animations

| Safe | Use Caution |
|------|-------------|
| Opacity fades | Parallax effects |
| Small transforms (<16px) | Auto-playing video |
| Color transitions | Flashing content (>3/sec) |
| Scale changes under 10% | Continuous animations |

### Pre-Launch Checklist

- [ ] All images have alt text
- [ ] Color contrast meets 4.5:1 minimum
- [ ] All interactive elements keyboard accessible
- [ ] Focus order is logical
- [ ] Focus indicators are visible
- [ ] Form fields have labels
- [ ] Error messages are clear
- [ ] Animations respect reduced motion
- [ ] Headings follow proper hierarchy
- [ ] Page has descriptive title
- [ ] Language set on html element

### Testing Tools

| Tool | Purpose |
|------|---------|
| **axe DevTools** | Automated accessibility testing |
| **WAVE** | Visual accessibility feedback |
| **Lighthouse** | Performance and a11y audit |
| **VoiceOver / NVDA** | Screen reader testing |
| **Keyboard only** | Tab through entire interface |

### Resources

- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)
- [A11y Project Checklist](https://www.a11yproject.com/checklist/)
- [Inclusive Design Principles](https://inclusivedesignprinciples.org/)

---

## Data Visualization

### Color Usage in Data

| Color | Purpose |
|-------|---------|
| **Amber** | Primary data |
| **Blue** | Comparison data |
| **Green** | Positive trend |
| **Red** | Negative trend |

### Map Color Guidelines

- Use color scales for continuous data (lighter = lower, darker = higher)
- Reserve red for warnings/risks, green for positive indicators
- Ensure sufficient contrast against map backgrounds
- Provide legends for all color-coded data

---

## Layout Principles

### Desktop Optimization

Standard three-column layout:

| Area | Width | Purpose |
|------|-------|---------|
| **Navigation** | ~200px | Fixed sidebar for quick access |
| **Main Content** | Flexible | Primary focus area - map, data views |
| **Details Panel** | ~280px | Contextual information |

### Spacing Rhythm

- Use consistent spacing between sections
- Group related elements with tighter spacing
- Give important elements breathing room
- Align elements to a consistent grid

---

## Development Guidelines

### Token Import Patterns

**TypeScript:**
```tsx
import { colors, typography, spacing } from '../src/tokens';
import { shadow, focusRing, coloredShadow } from '../src/tokens';
import { motion, duration, easing, transition } from '../src/tokens';
import { animation, keyframes } from '../src/tokens';
```

**CSS Custom Properties:**
```css
.component {
  color: var(--color-text-primary);
  font-family: var(--font-family-heading);
  padding: var(--spacing-s) var(--spacing-md);
  box-shadow: var(--shadow-md);
  transition: var(--transition-hover);
}
```

### Component Patterns

When building components:

1. Use semantic HTML elements
2. Apply design tokens (never hardcode values)
3. Include all interactive states
4. Ensure keyboard accessibility
5. Add proper ARIA attributes
6. Support reduced motion preference
7. Document with Storybook stories

### File Naming

- Stories: `ComponentName.stories.tsx`
- Components: `ComponentName.tsx`
- Styles: `ComponentName.css` or inline with tokens
- Documentation: `ComponentName.mdx`

---

## Token Reference Summary

### Colors
- `--color-brand-amber`, `--color-brand-orange`
- `--color-interaction-{error|success|disabled|hyperlink}`
- `--color-base-{black|white|background}`
- `--color-{neutral|amber|green|blue|orange}-{50-950}`
- `--color-text-{primary|secondary}`

### Typography
- `--font-family-{heading|body|mono}`
- `--font-size-{xs|sm|base|lg|xl|2xl|3xl|4xl}`
- `--font-weight-{regular|medium|semibold|bold}`
- `--line-height-{tight|normal|relaxed}`

### Spacing
- `--space-{0|1|2|3|4|5|6|7|8|10|12|16}`
- `--spacing-{xxs|xs|s|md|l|xl|xxl|3xl|4xl|5xl}`

### Shadows
- `--shadow-{xs|sm|md|lg|xl|2xl}`
- `--focus-ring-{default|error|success}`

### Motion
- `--duration-{instant|fastest|fast|normal|slow|slower|slowest}`
- `--ease-{linear|in|out|in-out|bounce|emphasized}`
- `--transition-{colors|hover|transform|opacity|all}`
