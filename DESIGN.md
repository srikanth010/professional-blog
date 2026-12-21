# Design

## Color

| Token | Value | Usage |
|-------|-------|-------|
| `--background` | `#121211` | Page background (warm charcoal) |
| `--foreground` | `#ebe9e3` | Primary text, headings |
| `--muted` | `#a3a097` | Secondary text |
| `--accent` | `#e2a04a` | Primary buttons, active nav underline, focus ring |
| `--card` | `#1a1a18` | Tiles, inputs, chat panel |
| `--card-border` | `#2c2b28` | Borders and section rules |

**Strategy:** warm neutrals plus one amber accent, used sparingly. No gradients, blur blobs, glass effects or extra hues. Logos sit on an off-white `#f4f2ec` surface because several are dark marks.

## Typography

- **Headings:** Fraunces (serif), `font-serif`. Section headings are left-aligned, `text-3xl sm:text-4xl`, sitting under a thin top rule. No eyebrow labels, no accent-coloured words.
- **Body:** IBM Plex Sans, `font-sans`.
- **Meta (dates, tags, role line):** IBM Plex Mono, `font-mono`. Tags are plain text joined with ` · `, not pills.
- No all-caps labels or wide letter-spacing.

## Layout

### Spacing Scale

| Token | Value | Usage |
|-------|-------|-------|
| xs | 0.5rem (8px) | Small gaps, inner padding |
| sm | 1rem (16px) | Component spacing |
| md | 1.5rem (24px) | Section padding |
| lg | 2rem (32px) | Block spacing |
| xl | 3rem (48px) | Major section gaps |

### Responsive Grid

**Mobile-first.**
- Default: `grid-cols-2` for tile grids.
- Tablet (md): `grid-cols-3` for 3-column layouts.
- Desktop (lg): `grid-cols-4` for wider layouts.

**For flexible grids:**
```css
grid: repeat(auto-fit, minmax(280px, 1fr));
```

### Breakpoints

- `sm`: 640px (tablets)
- `md`: 768px (tablets/small desktops)
- `lg`: 1024px (desktops)
- `xl`: 1280px (large desktops)

### Container

Maximum content width: `max-w-5xl` (64rem / 1024px). Applied to section content for readability and focus. `.section` class handles horizontal padding responsively:
- Mobile: 1.5rem (24px)
- Tablet: 2rem (32px)
- Desktop: 3rem (48px)

## Motion

None, on purpose. No scroll-reveal fade-ins, marquees or hover scaling; only CSS colour transitions on hover/focus, which `prefers-reduced-motion` shortens to near zero.

## Components

- **Buttons:** primary is `rounded-md bg-accent text-background`; secondary is an underlined text link.
- **Inputs:** `rounded-md border-card-border bg-card`, border turns accent on focus. Visible labels, no fake placeholders.
- **About:** three short prose paragraphs on the left, a `rounded-lg bg-card` facts list (`dl`) on the right.
- **Experience:** a list, not cards. Left column has the company logo on an off-white `#f4f2ec` box (`h-16 w-32`, contained, so wide logos fit) and the mono date; right column has role · company, description, tags.
- **Nav:** solid top bar with a bottom border. Name on the left (hidden on mobile), links on the right, active link underlined in accent.

## Accessibility

### WCAG AA Compliance

- ✓ Contrast: All text ≥4.5:1 against backgrounds
- ✓ Keyboard navigation: All interactive elements reachable via Tab
- ✓ Focus indicators: `:focus-visible` ring on all interactive elements
- ✓ Semantic HTML: Proper `<section>`, `<article>`, headings, form labels
- ✓ Reduced motion: All animations disabled when `@media (prefers-reduced-motion: reduce)`
- ✓ Image alt text: All images have descriptive alt attributes
- ✓ Form accessibility: Inputs have associated labels, error messages clear

### Focus Management

- **Focus visible ring:** 2px solid `var(--accent)` with 2px offset
- **Applied to:** Links, buttons, form inputs, interactive tiles
- **Disabled on:** Inactive state (when not focused)

### Reduced Motion

All Framer Motion animations check `useReducedMotion()` hook:
- Duration → 0ms
- Y offset (entrance) → 0 (no translate, fade only)
- Delay → 0 (all at once)

CSS media query fallback:
```css
@media (prefers-reduced-motion: reduce) {
  * { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
}
```

## Tokens (CSS Variables)

All design decisions are rooted in CSS custom properties (`app/globals.css`):

```css
:root {
  /* Colors */
  --background: #0a0a0f;
  --foreground: #e4e4e7;
  --muted: #a1a1aa;
  --accent: #8b5cf6;
  --accent-hover: #a78bfa;
  --card: #18181b;
  --card-border: #27272a;

  /* Typography */
  --font-sans: "Geist", system-ui, ...;
  --font-mono: "Geist Mono", ...;

  /* Motion */
  --motion-duration: 0.3s;
  --motion-easing: cubic-bezier(0.16, 1, 0.3, 1);
}
```

**Usage:**
- Colors: `color: var(--foreground)` in styles
- Fonts: `font-family: var(--font-sans)`
- Always apply through CSS, never inline hex values

## Anti-Patterns (What NOT to do)

✗ **Gradient text** (`background-clip: text`). Use solid colors. Removed `.text-gradient-shimmer` class in favor of `.accent-text`.

✗ **Hard-coded colors.** All colors go through CSS variables or Tailwind tokens. Never inline `rgb()` or `#hex` except in rare animation keyframes.

✗ **Glassmorphism as default.** The `.glass` and `.glass-strong` utilities exist but are not the primary card style. Use solid backgrounds + borders.

✗ **Nested cards.** One level of nesting maximum. Layouts should be grid/flex-based, not card-inception.

✗ **Bounce/elastic easing.** Use expo/quart ease-out only. No spring defaults.

✗ **Mouse-only interactions.** All interactive states (hover, focus) have keyboard equivalents. No `onMouseEnter` without `onFocus`.

## Future Considerations

- **Dark mode only** (current). Light mode could be added via CSS `color-scheme` and `:light` media query if needed.
- **Theming** (optional). Palette is committed to purple; future themes would swap `--accent` and related colors.
- **Design tokens file** (optional). Consider exporting tokens to JSON or design system docs for consistency with design tools.
